-- ==============================================================================
-- ALPHA ASSETS — UNIFIED SUPABASE DATABASE SETUP (SINGLE MASTER FILE)
-- Run this ONCE in Supabase Dashboard -> SQL Editor -> New Query
-- Safe & idempotent: can be re-run without breaking existing objects.
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==============================================================================
-- 2. ENUM TYPES
-- ==============================================================================
DO $$ BEGIN CREATE TYPE user_role AS ENUM ('user', 'admin'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN CREATE TYPE transaction_type AS ENUM ('deposit', 'withdraw', 'invest', 'interest_payout', 'referral_commission', 'admin_adjustment'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN CREATE TYPE wallet_type AS ENUM ('deposit_wallet', 'interest_wallet'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN CREATE TYPE request_status AS ENUM ('pending', 'approved', 'rejected'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN CREATE TYPE investment_status AS ENUM ('active', 'completed', 'cancelled'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN CREATE TYPE kyc_status AS ENUM ('unverified', 'pending', 'approved', 'rejected'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN CREATE TYPE referral_commission_type AS ENUM ('deposit', 'invest', 'interest'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- ==============================================================================
-- 3. CORE TABLES
-- ==============================================================================

-- 3.1 PROFILES (Extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT,
    username TEXT UNIQUE,
    phone TEXT,
    avatar_url TEXT,
    role user_role DEFAULT 'user',

    -- Wallets & Balances
    deposit_wallet NUMERIC(15, 2) DEFAULT 0.00 CHECK (deposit_wallet >= 0),
    interest_wallet NUMERIC(15, 2) DEFAULT 0.00 CHECK (interest_wallet >= 0),

    -- Payout Destination Settings
    payout_qr_code_url TEXT,
    payout_address TEXT,
    payout_method TEXT,

    -- Referral System
    referral_code TEXT UNIQUE NOT NULL DEFAULT substring(md5(random()::text) FROM 1 FOR 8),
    referred_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,

    -- Status & Metadata
    status TEXT DEFAULT 'active',
    is_banned BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ensure all required columns exist if public.profiles was pre-created by a starter template
ALTER TABLE public.profiles
    ADD COLUMN IF NOT EXISTS email TEXT,
    ADD COLUMN IF NOT EXISTS full_name TEXT,
    ADD COLUMN IF NOT EXISTS username TEXT,
    ADD COLUMN IF NOT EXISTS phone TEXT,
    ADD COLUMN IF NOT EXISTS avatar_url TEXT,
    ADD COLUMN IF NOT EXISTS role user_role DEFAULT 'user',
    ADD COLUMN IF NOT EXISTS deposit_wallet NUMERIC(15, 2) DEFAULT 0.00,
    ADD COLUMN IF NOT EXISTS interest_wallet NUMERIC(15, 2) DEFAULT 0.00,
    ADD COLUMN IF NOT EXISTS payout_qr_code_url TEXT,
    ADD COLUMN IF NOT EXISTS payout_address TEXT,
    ADD COLUMN IF NOT EXISTS payout_method TEXT,
    ADD COLUMN IF NOT EXISTS referral_code TEXT DEFAULT substring(md5(random()::text) FROM 1 FOR 8),
    ADD COLUMN IF NOT EXISTS referred_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'active',
    ADD COLUMN IF NOT EXISTS is_banned BOOLEAN DEFAULT false,
    ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT NOW(),
    ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();

-- 3.2 INVESTMENT PLANS
CREATE TABLE IF NOT EXISTS public.investment_plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    badge TEXT DEFAULT 'Popular',
    description TEXT,
    min_amount NUMERIC(15, 2) NOT NULL DEFAULT 10.00,
    max_amount NUMERIC(15, 2) NOT NULL DEFAULT 1000.00,
    fixed_amount NUMERIC(15, 2) DEFAULT NULL,
    roi_percentage NUMERIC(5, 2) NOT NULL,
    payout_interval_hours NUMERIC(10, 4) NOT NULL DEFAULT 168,
    total_payout_periods INT NOT NULL,
    capital_back BOOLEAN DEFAULT true,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.investment_plans
    ADD COLUMN IF NOT EXISTS badge TEXT DEFAULT 'Popular',
    ADD COLUMN IF NOT EXISTS description TEXT,
    ADD COLUMN IF NOT EXISTS min_amount NUMERIC(15, 2) DEFAULT 10.00,
    ADD COLUMN IF NOT EXISTS max_amount NUMERIC(15, 2) DEFAULT 1000.00,
    ADD COLUMN IF NOT EXISTS fixed_amount NUMERIC(15, 2) DEFAULT NULL,
    ADD COLUMN IF NOT EXISTS roi_percentage NUMERIC(5, 2) DEFAULT 2.50,
    ADD COLUMN IF NOT EXISTS payout_interval_hours NUMERIC(10, 4) DEFAULT 168,
    ADD COLUMN IF NOT EXISTS total_payout_periods INT DEFAULT 8,
    ADD COLUMN IF NOT EXISTS capital_back BOOLEAN DEFAULT true,
    ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true;

-- 3.3 USER INVESTMENTS
CREATE TABLE IF NOT EXISTS public.user_investments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    plan_id UUID NOT NULL REFERENCES public.investment_plans(id) ON DELETE RESTRICT,
    invest_amount NUMERIC(15, 2) NOT NULL,
    payout_per_period NUMERIC(15, 2) NOT NULL,
    total_payout_periods INT NOT NULL,
    paid_periods INT DEFAULT 0,
    total_profit_earned NUMERIC(15, 2) DEFAULT 0.00,
    status investment_status DEFAULT 'active',
    next_payout_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.4 TRANSACTIONS LEDGER
CREATE TABLE IF NOT EXISTS public.transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    type transaction_type NOT NULL,
    wallet wallet_type NOT NULL,
    amount NUMERIC(28, 8) NOT NULL,
    charge NUMERIC(15, 2) DEFAULT 0.00,
    post_balance NUMERIC(28, 8) NOT NULL,
    description TEXT NOT NULL,
    trx_ref TEXT UNIQUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.5 WALLET TRANSACTIONS (Ledger view used by user/admin reports)
CREATE TABLE IF NOT EXISTS public.wallet_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    type TEXT NOT NULL,
    wallet TEXT DEFAULT 'deposit_wallet',
    amount NUMERIC(28, 8) NOT NULL,
    charge NUMERIC(15, 2) DEFAULT 0.00,
    post_balance NUMERIC(28, 8) DEFAULT 0.00,
    description TEXT,
    reference TEXT,
    status TEXT DEFAULT 'completed',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.6 DEPOSITS
CREATE TABLE IF NOT EXISTS public.deposits (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    amount NUMERIC(15, 2) NOT NULL,
    charge NUMERIC(15, 2) DEFAULT 0.00,
    final_amount NUMERIC(15, 2) NOT NULL,
    gateway_name TEXT NOT NULL,
    trx_id TEXT UNIQUE NOT NULL,
    proof_url TEXT,
    crypto_symbol TEXT,
    crypto_amount NUMERIC(28, 8),
    tx_hash TEXT,
    status request_status DEFAULT 'pending',
    admin_feedback TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.deposits
    ADD COLUMN IF NOT EXISTS crypto_symbol TEXT,
    ADD COLUMN IF NOT EXISTS crypto_amount NUMERIC(28, 8),
    ADD COLUMN IF NOT EXISTS tx_hash TEXT;

-- 3.7 WITHDRAWALS
CREATE TABLE IF NOT EXISTS public.withdrawals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    amount NUMERIC(15, 2) NOT NULL,
    charge NUMERIC(15, 2) DEFAULT 0.00,
    net_amount NUMERIC(15, 2) NOT NULL,
    method_name TEXT NOT NULL,
    wallet_type wallet_type DEFAULT 'interest_wallet',
    account_details JSONB NOT NULL DEFAULT '{}'::jsonb,
    qr_code_url TEXT,
    crypto_symbol TEXT,
    crypto_amount NUMERIC(28, 8),
    destination_address TEXT,
    destination_tag TEXT,
    status request_status DEFAULT 'pending',
    admin_feedback TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.withdrawals
    ADD COLUMN IF NOT EXISTS wallet_type wallet_type DEFAULT 'interest_wallet',
    ADD COLUMN IF NOT EXISTS qr_code_url TEXT,
    ADD COLUMN IF NOT EXISTS crypto_symbol TEXT,
    ADD COLUMN IF NOT EXISTS crypto_amount NUMERIC(28, 8),
    ADD COLUMN IF NOT EXISTS destination_address TEXT,
    ADD COLUMN IF NOT EXISTS destination_tag TEXT;

-- 3.8 REFERRAL LEVELS & COMMISSIONS
CREATE TABLE IF NOT EXISTS public.referral_levels (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    level INT NOT NULL UNIQUE,
    commission_percent NUMERIC(5, 2) NOT NULL,
    type referral_commission_type DEFAULT 'deposit',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.investment_plans
    ADD COLUMN IF NOT EXISTS badge TEXT DEFAULT 'Popular',
    ADD COLUMN IF NOT EXISTS description TEXT,
    ADD COLUMN IF NOT EXISTS min_amount NUMERIC(15, 2) DEFAULT 10.00,
    ADD COLUMN IF NOT EXISTS max_amount NUMERIC(15, 2) DEFAULT 1000.00,
    ADD COLUMN IF NOT EXISTS fixed_amount NUMERIC(15, 2) DEFAULT NULL,
    ADD COLUMN IF NOT EXISTS roi_percentage NUMERIC(5, 2) DEFAULT 2.50,
    ADD COLUMN IF NOT EXISTS payout_interval_hours NUMERIC(10, 4) DEFAULT 168,
    ADD COLUMN IF NOT EXISTS total_payout_periods INT DEFAULT 8,
    ADD COLUMN IF NOT EXISTS capital_back BOOLEAN DEFAULT true,
    ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true;

CREATE TABLE IF NOT EXISTS public.referral_commissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    referrer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    referee_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    level INT DEFAULT 1,
    amount NUMERIC(15, 2) NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.9 PAYMENT GATEWAYS & WITHDRAWAL METHODS
CREATE TABLE IF NOT EXISTS public.gateways (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    code TEXT NOT NULL UNIQUE,
    is_automatic BOOLEAN DEFAULT false,
    min_limit NUMERIC(15, 2) NOT NULL DEFAULT 10.00,
    max_limit NUMERIC(15, 2) NOT NULL DEFAULT 10000.00,
    fixed_charge NUMERIC(15, 2) DEFAULT 0.00,
    percent_charge NUMERIC(5, 2) DEFAULT 0.00,
    rate NUMERIC(15, 4) DEFAULT 1.0000,
    currency TEXT DEFAULT 'USD',
    wallet_address TEXT,
    qr_code_url TEXT,
    instructions TEXT,
    credentials JSONB DEFAULT '{}'::jsonb,
    status BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.gateways
    ADD COLUMN IF NOT EXISTS qr_code_url TEXT;

CREATE TABLE IF NOT EXISTS public.withdraw_methods (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    code TEXT NOT NULL UNIQUE,
    min_limit NUMERIC(15, 2) NOT NULL DEFAULT 10.00,
    max_limit NUMERIC(15, 2) NOT NULL DEFAULT 5000.00,
    fixed_charge NUMERIC(15, 2) DEFAULT 0.00,
    percent_charge NUMERIC(5, 2) DEFAULT 0.00,
    currency TEXT DEFAULT 'USD',
    required_fields JSONB DEFAULT '["Wallet Address or Bank Account Details"]'::jsonb,
    status BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3.10 MULTI-CURRENCY CRYPTO WALLETS
CREATE TABLE IF NOT EXISTS public.crypto_currencies (
    symbol TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    network TEXT NOT NULL,
    decimals INT NOT NULL DEFAULT 8,
    icon_svg TEXT,
    wallet_address TEXT,
    requires_tag BOOLEAN DEFAULT false,
    tag_value TEXT,
    qr_code_url TEXT,
    min_deposit NUMERIC(28, 8) DEFAULT 0.0001,
    min_withdraw NUMERIC(28, 8) DEFAULT 0.0001,
    withdraw_fee NUMERIC(28, 8) DEFAULT 0.00005,
    is_active BOOLEAN DEFAULT true,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.user_crypto_balances (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    symbol TEXT NOT NULL REFERENCES public.crypto_currencies(symbol) ON DELETE RESTRICT,
    balance NUMERIC(28, 8) NOT NULL DEFAULT 0.00000000 CHECK (balance >= 0),
    locked_balance NUMERIC(28, 8) NOT NULL DEFAULT 0.00000000 CHECK (locked_balance >= 0),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, symbol)
);

-- 3.11 KYC, NOTIFICATIONS, BLOGS & SETTINGS
CREATE TABLE IF NOT EXISTS public.kyc_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    document_type TEXT NOT NULL,
    document_number TEXT,
    document_front_url TEXT NOT NULL,
    document_back_url TEXT,
    address_proof_url TEXT,
    status kyc_status DEFAULT 'pending',
    admin_feedback TEXT,
    submitted_at TIMESTAMPTZ DEFAULT NOW(),
    reviewed_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    type TEXT DEFAULT 'info',
    link TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.blogs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    cover_image TEXT,
    excerpt TEXT,
    content TEXT NOT NULL,
    is_published BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.site_settings (
    id INT PRIMARY KEY DEFAULT 1,
    site_name TEXT DEFAULT 'AlphaAssets',
    site_email TEXT DEFAULT 'support@alphaassets.io',
    currency_symbol TEXT DEFAULT '$',
    currency_code TEXT DEFAULT 'USD',
    logo_url TEXT,
    favicon_url TEXT,
    maintenance_mode BOOLEAN DEFAULT false,
    kyc_mandatory BOOLEAN DEFAULT false,
    two_fa_mandatory BOOLEAN DEFAULT false,
    signup_bonus NUMERIC(15, 2) DEFAULT 0.00,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT single_row_settings CHECK (id = 1)
);

CREATE TABLE IF NOT EXISTS public.system_settings (
    id INT PRIMARY KEY DEFAULT 1,
    meta JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT single_row_system_settings CHECK (id = 1)
);

-- ==============================================================================
-- 4. DEFAULT SEED DATA
-- ==============================================================================

-- 4.1 Site & CMS Settings
INSERT INTO public.site_settings (id, site_name, site_email, currency_symbol, currency_code)
VALUES (1, 'AlphaAssets', 'support@alphaassets.io', '$', 'USD')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.system_settings (id, meta)
VALUES (1, '{}'::jsonb)
ON CONFLICT (id) DO NOTHING;

-- 4.2 Official Investment Packages (safe even if name has no unique constraint)
INSERT INTO public.investment_plans (name, badge, description, min_amount, max_amount, roi_percentage, payout_interval_hours, total_payout_periods, capital_back, is_active)
SELECT v.name, v.badge, v.description, v.min_amount, v.max_amount, v.roi_percentage, v.payout_interval_hours, v.total_payout_periods, v.capital_back, v.is_active
FROM (VALUES
    ('Regular Package',  'Starter Tier',   '2.5% weekly return with principal returned at maturity.', 500.00, 2000.00, 2.50, 168, 8, true, true),
    ('Silver Package',   'Growth Tier',    '4.0% weekly return with multi-tier affiliate earnings.', 3000.00, 5000.00, 4.00, 168, 12, true, true),
    ('Gold Package',     'Most Popular',   '6.0% weekly return with dedicated account management.', 10000.00, 20000.00, 6.00, 168, 16, true, true),
    ('VIP Package',      'High Yield',     '10.0% weekly return with custom vault storage & 24/7 support.', 50000.00, 200000.00, 10.00, 168, 24, true, true),
    ('Ultimate Package', 'Executive Tier', '12.0% weekly return with institutional cold custody & private wealth advisory.', 500000.00, 3000000.00, 12.00, 168, 36, true, true),
    ('Elites Package',   'Exclusive Tier', '15.5% weekly return. Eligible for company house loan financing with installment terms.', 5000000.00, 20000000.00, 15.50, 168, 52, true, true)
) AS v(name, badge, description, min_amount, max_amount, roi_percentage, payout_interval_hours, total_payout_periods, capital_back, is_active)
WHERE NOT EXISTS (SELECT 1 FROM public.investment_plans p WHERE p.name = v.name);

-- 4.3 Default Gateways
INSERT INTO public.gateways (name, code, is_automatic, min_limit, max_limit, wallet_address, instructions)
VALUES
('USDT (TRC20)',       'usdt_trc20', false, 20.00,  50000.00,  'T9yD14Nj9j7x8kL2m1n0PqRsTuVwXyZ3aB', 'Send exact USDT TRC20 amount to the wallet address and paste your TxHash below.'),
('Bitcoin (BTC)',      'bitcoin',    false, 50.00,  100000.00, 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh', 'Transfer BTC amount to wallet address and provide Transaction ID.'),
('Bank Wire Transfer', 'bank_wire',  false, 100.00, 250000.00, 'IBAN: US98765432109876543210', 'Transfer funds via SWIFT/Bank wire and upload deposit receipt.')
ON CONFLICT (code) DO NOTHING;

-- 4.4 Default Withdrawal Methods
INSERT INTO public.withdraw_methods (name, code, min_limit, max_limit, fixed_charge, percent_charge)
VALUES
('USDT TRC20 Payout',     'usdt_trc20_w',    10.00, 10000.00, 1.00, 0.50),
('Bitcoin Payout',        'bitcoin_w',       25.00, 25000.00, 2.00, 1.00),
('Bank Account Transfer', 'bank_transfer_w', 50.00, 50000.00, 5.00, 1.50)
ON CONFLICT (code) DO NOTHING;

-- 4.5 Referral Levels (5%, 3%, 1%)
INSERT INTO public.referral_levels (level, commission_percent, type)
VALUES
(1, 5.00, 'deposit'),
(2, 3.00, 'deposit'),
(3, 1.00, 'deposit')
ON CONFLICT (level) DO NOTHING;

-- 4.6 Supported Cryptocurrencies
INSERT INTO public.crypto_currencies (symbol, name, network, decimals, wallet_address, requires_tag, tag_value, min_deposit, min_withdraw, withdraw_fee, sort_order)
VALUES
('XRP',  'Ripple',     'XRPL (Ripple Ledger)', 6, 'rEb8TK3gBgk5auZkwc6sHnwrGVJH8DuaLh',         true,  '583921', 10.000000, 15.000000, 0.250000, 1),
('BTC',  'Bitcoin',    'Bitcoin Network',      8, 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',  false, NULL,     0.000500,  0.001000,  0.000200, 2),
('ETH',  'Ethereum',   'ERC-20',               8, '0x71C83d3b7da5F23e098a5F38A88950d81745Fe1e',  false, NULL,     0.010000,  0.020000,  0.003000, 3),
('USDT', 'Tether USD', 'TRC-20 / TRON',        6, 'T9yD14Nj9j7x8kL2m1n0PqRsTuVwXyZ3aB',          false, NULL,     20.000000, 25.000000, 1.000000, 4),
('SOL',  'Solana',     'Solana Mainnet',       8, '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU', false, NULL,     0.100000,  0.200000,  0.010000, 5)
ON CONFLICT (symbol) DO NOTHING;

-- ==============================================================================
-- 5. HELPER FUNCTIONS & TRIGGERS
-- ==============================================================================

-- 5.1 Non-recursive Admin Check
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = public
AS $$
  SELECT COALESCE(
    (SELECT role = 'admin' FROM public.profiles WHERE id = auth.uid()),
    false
  ) OR (
    COALESCE((auth.jwt() -> 'user_metadata' ->> 'role'), '') = 'admin'
  ) OR (
    COALESCE((auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin'
  );
$$;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated, anon, service_role;

-- 5.2 Auto-Initialize Crypto Wallets for a User
CREATE OR REPLACE FUNCTION public.initialize_user_crypto_wallets(p_user_id UUID)
RETURNS VOID AS $$
BEGIN
    INSERT INTO public.user_crypto_balances (user_id, symbol, balance, locked_balance)
    SELECT p_user_id, c.symbol, 0.00000000, 0.00000000
    FROM public.crypto_currencies c
    WHERE c.is_active = true
    ON CONFLICT (user_id, symbol) DO NOTHING;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.trg_init_user_wallets()
RETURNS TRIGGER AS $$
BEGIN
    PERFORM public.initialize_user_crypto_wallets(NEW.id);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_auto_init_crypto_wallets ON public.profiles;
CREATE TRIGGER trg_auto_init_crypto_wallets
    AFTER INSERT ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.trg_init_user_wallets();

-- 5.3 Automatic Profile Creation on Signup (with Referral Linking)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
    v_referrer_id UUID := NULL;
    v_ref_code TEXT;
BEGIN
    v_ref_code := NEW.raw_user_meta_data->>'referred_by_code';

    IF v_ref_code IS NOT NULL AND v_ref_code != '' THEN
        SELECT id INTO v_referrer_id
        FROM public.profiles
        WHERE referral_code = v_ref_code
        LIMIT 1;
    END IF;

    INSERT INTO public.profiles (id, email, full_name, username, avatar_url, role, referred_by)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
        COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1) || '_' || substring(md5(random()::text) FROM 1 FOR 4)),
        NEW.raw_user_meta_data->>'avatar_url',
        COALESCE((NEW.raw_user_meta_data->>'role')::public.user_role, 'user'::public.user_role),
        v_referrer_id
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 5.4 Keep auth.users role metadata in sync with profiles.role
CREATE OR REPLACE FUNCTION public.sync_profile_role_to_auth()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.role IS DISTINCT FROM NEW.role THEN
        UPDATE auth.users
        SET raw_user_meta_data = jsonb_set(COALESCE(raw_user_meta_data, '{}'::jsonb), '{role}', to_jsonb(NEW.role::text)),
            raw_app_meta_data  = jsonb_set(COALESCE(raw_app_meta_data,  '{}'::jsonb), '{role}', to_jsonb(NEW.role::text))
        WHERE id = NEW.id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_sync_profile_role_to_auth ON public.profiles;
CREATE TRIGGER trg_sync_profile_role_to_auth
    AFTER UPDATE OF role ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.sync_profile_role_to_auth();

-- 5.5 Prevent Non-Admin Direct Tampering of Balances & Roles
CREATE OR REPLACE FUNCTION public.protect_profile_sensitive_columns()
RETURNS TRIGGER AS $$
BEGIN
    IF (current_user = 'authenticated' OR current_user = 'anon') THEN
        IF NOT public.is_admin() THEN
            IF OLD.deposit_wallet IS DISTINCT FROM NEW.deposit_wallet OR
               OLD.interest_wallet IS DISTINCT FROM NEW.interest_wallet OR
               OLD.role IS DISTINCT FROM NEW.role THEN
                RAISE EXCEPTION 'Unauthorized attempt to modify financial balances or roles.';
            END IF;
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_protect_profile_sensitive_columns ON public.profiles;
CREATE TRIGGER trg_protect_profile_sensitive_columns
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.protect_profile_sensitive_columns();

-- ==============================================================================
-- 6. ATOMIC FINANCIAL & ADMIN RPCs
-- ==============================================================================

-- 6.1 Admin Set User Role
CREATE OR REPLACE FUNCTION public.admin_set_user_role_rpc(
    p_user_id UUID,
    p_role public.user_role
) RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
BEGIN
    IF NOT public.is_admin() THEN
        RETURN jsonb_build_object('success', false, 'message', 'Unauthorized: Only administrators can manage roles.');
    END IF;

    UPDATE public.profiles SET role = p_role, updated_at = NOW() WHERE id = p_user_id;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('success', false, 'message', 'Target user profile not found.');
    END IF;

    UPDATE auth.users
    SET raw_user_meta_data = jsonb_set(COALESCE(raw_user_meta_data, '{}'::jsonb), '{role}', to_jsonb(p_role::text)),
        raw_app_meta_data  = jsonb_set(COALESCE(raw_app_meta_data,  '{}'::jsonb), '{role}', to_jsonb(p_role::text))
    WHERE id = p_user_id;

    RETURN jsonb_build_object('success', true, 'message', 'User role successfully updated to ' || p_role::text);
END;
$$;
GRANT EXECUTE ON FUNCTION public.admin_set_user_role_rpc(UUID, public.user_role) TO authenticated;

-- 6.2 Process Investment RPC
CREATE OR REPLACE FUNCTION public.process_investment_rpc(
    p_user_id UUID,
    p_plan_id TEXT,
    p_amount NUMERIC,
    p_wallet_type wallet_type DEFAULT 'deposit_wallet'
) RETURNS JSONB AS $$
DECLARE
    v_current_bal NUMERIC;
    v_new_bal NUMERIC;
    v_plan RECORD;
    v_target_plan_id UUID;
    v_rate NUMERIC;
    v_payout_per_period NUMERIC;
    v_repeat_time INTEGER := 8;
    v_interval_hours NUMERIC := 168;
    v_next_payout TIMESTAMPTZ;
    v_investment_id UUID;
    v_trx_ref TEXT;
BEGIN
    IF p_amount <= 0 THEN
        RETURN jsonb_build_object('success', false, 'message', 'Investment amount must be greater than zero.');
    END IF;

    IF p_wallet_type = 'deposit_wallet' THEN
        SELECT deposit_wallet INTO v_current_bal FROM public.profiles WHERE id = p_user_id FOR UPDATE;
    ELSE
        SELECT interest_wallet INTO v_current_bal FROM public.profiles WHERE id = p_user_id FOR UPDATE;
    END IF;

    IF v_current_bal IS NULL OR v_current_bal < p_amount THEN
        RETURN jsonb_build_object('success', false, 'message', 'Insufficient wallet balance to create investment.');
    END IF;

    SELECT * INTO v_plan FROM public.investment_plans
    WHERE (id::text = p_plan_id OR name ILIKE '%' || p_plan_id || '%') AND is_active = true
    LIMIT 1;

    IF FOUND THEN
        v_target_plan_id := v_plan.id;
        v_rate := v_plan.roi_percentage / 100.0;
        v_repeat_time := COALESCE(v_plan.total_payout_periods, 8);
        v_interval_hours := COALESCE(v_plan.payout_interval_hours, 168);
    ELSE
        SELECT id INTO v_target_plan_id FROM public.investment_plans WHERE is_active = true LIMIT 1;
        IF v_target_plan_id IS NULL THEN
            RETURN jsonb_build_object('success', false, 'message', 'No active investment plan available.');
        END IF;
        v_rate := 0.025;
    END IF;

    v_payout_per_period := p_amount * v_rate;
    v_next_payout := NOW() + (v_interval_hours * INTERVAL '1 hour');

    IF p_wallet_type = 'deposit_wallet' THEN
        UPDATE public.profiles SET deposit_wallet = deposit_wallet - p_amount, updated_at = NOW()
        WHERE id = p_user_id RETURNING deposit_wallet INTO v_new_bal;
    ELSE
        UPDATE public.profiles SET interest_wallet = interest_wallet - p_amount, updated_at = NOW()
        WHERE id = p_user_id RETURNING interest_wallet INTO v_new_bal;
    END IF;

    INSERT INTO public.user_investments (
        user_id, plan_id, invest_amount, payout_per_period,
        total_payout_periods, paid_periods, next_payout_at, status
    ) VALUES (
        p_user_id, v_target_plan_id, p_amount, v_payout_per_period,
        v_repeat_time, 0, v_next_payout, 'active'::investment_status
    ) RETURNING id INTO v_investment_id;

    v_trx_ref := 'INV-' || upper(substring(md5(random()::text) FROM 1 FOR 10));
    INSERT INTO public.transactions (
        user_id, type, wallet, amount, charge, post_balance, description, trx_ref
    ) VALUES (
        p_user_id, 'invest', p_wallet_type, p_amount, 0.00,
        v_new_bal, 'Investment created in package (' || COALESCE(v_plan.name, 'Package') || ')', v_trx_ref
    );

    RETURN jsonb_build_object(
        'success', true,
        'message', 'Investment created successfully.',
        'investment_id', v_investment_id,
        'new_balance', v_new_bal
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 6.3 Automated ROI Payout Engine RPC
CREATE OR REPLACE FUNCTION public.process_investment_payouts_rpc()
RETURNS JSONB AS $$
DECLARE
    v_inv RECORD;
    v_count INTEGER := 0;
    v_new_bal NUMERIC;
    v_trx_ref TEXT;
    v_new_paid INTEGER;
    v_is_completed BOOLEAN;
    v_interval NUMERIC;
BEGIN
    FOR v_inv IN
        SELECT ui.*, p.interest_wallet, ip.payout_interval_hours, ip.capital_back
        FROM public.user_investments ui
        JOIN public.profiles p ON p.id = ui.user_id
        LEFT JOIN public.investment_plans ip ON ip.id = ui.plan_id
        WHERE ui.status = 'active'
          AND ui.next_payout_at <= NOW()
          AND ui.paid_periods < ui.total_payout_periods
        FOR UPDATE OF ui
    LOOP
        v_new_paid := v_inv.paid_periods + 1;
        v_is_completed := (v_new_paid >= v_inv.total_payout_periods);
        v_interval := COALESCE(v_inv.payout_interval_hours, 168);

        UPDATE public.profiles
        SET interest_wallet = interest_wallet + v_inv.payout_per_period, updated_at = NOW()
        WHERE id = v_inv.user_id
        RETURNING interest_wallet INTO v_new_bal;

        UPDATE public.user_investments
        SET paid_periods = v_new_paid,
            total_profit_earned = COALESCE(total_profit_earned, 0) + v_inv.payout_per_period,
            next_payout_at = CASE WHEN v_is_completed THEN NOW() ELSE NOW() + (v_interval * INTERVAL '1 hour') END,
            status = CASE WHEN v_is_completed THEN 'completed'::investment_status ELSE 'active'::investment_status END,
            updated_at = NOW()
        WHERE id = v_inv.id;

        v_trx_ref := 'ROI-' || upper(substring(md5(random()::text) FROM 1 FOR 10));
        INSERT INTO public.transactions (
            user_id, type, wallet, amount, charge, post_balance, description, trx_ref
        ) VALUES (
            v_inv.user_id, 'interest_payout'::transaction_type, 'interest_wallet', v_inv.payout_per_period, 0.00,
            v_new_bal, 'ROI payout period ' || v_new_paid || '/' || v_inv.total_payout_periods, v_trx_ref
        );

        IF v_is_completed AND COALESCE(v_inv.capital_back, true) THEN
            UPDATE public.profiles
            SET deposit_wallet = deposit_wallet + v_inv.invest_amount, updated_at = NOW()
            WHERE id = v_inv.user_id
            RETURNING deposit_wallet INTO v_new_bal;

            v_trx_ref := 'CAP-' || upper(substring(md5(random()::text) FROM 1 FOR 10));
            INSERT INTO public.transactions (
                user_id, type, wallet, amount, charge, post_balance, description, trx_ref
            ) VALUES (
                v_inv.user_id, 'admin_adjustment'::transaction_type, 'deposit_wallet', v_inv.invest_amount, 0.00,
                v_new_bal, 'Capital returned upon plan maturity completion', v_trx_ref
            );
        END IF;

        v_count := v_count + 1;
    END LOOP;

    RETURN jsonb_build_object(
        'success', true,
        'message', 'Processed ' || v_count || ' ROI investment payouts.',
        'payouts_processed', v_count
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 6.4 Approve Deposit RPC (with Multi-Level Referrals)
CREATE OR REPLACE FUNCTION public.approve_deposit_rpc(
    p_deposit_id UUID,
    p_admin_id UUID,
    p_feedback TEXT DEFAULT 'Approved by admin'
) RETURNS JSONB AS $$
DECLARE
    v_deposit RECORD;
    v_new_balance NUMERIC;
    v_trx_ref TEXT;
    v_current_referrer UUID;
    v_lvl RECORD;
    v_comm_amount NUMERIC;
    v_ref_trx_ref TEXT;
    v_ref_post_bal NUMERIC;
BEGIN
    SELECT * INTO v_deposit FROM public.deposits WHERE id = p_deposit_id FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('success', false, 'message', 'Deposit record not found.');
    END IF;
    IF v_deposit.status != 'pending' THEN
        RETURN jsonb_build_object('success', false, 'message', 'Deposit request is already processed.');
    END IF;

    UPDATE public.deposits SET status = 'approved', admin_feedback = p_feedback, updated_at = NOW() WHERE id = p_deposit_id;

    UPDATE public.profiles
    SET deposit_wallet = deposit_wallet + v_deposit.final_amount, updated_at = NOW()
    WHERE id = v_deposit.user_id
    RETURNING deposit_wallet INTO v_new_balance;

    v_trx_ref := 'DEP-' || upper(substring(md5(random()::text) FROM 1 FOR 10));
    INSERT INTO public.transactions (
        user_id, type, wallet, amount, charge, post_balance, description, trx_ref
    ) VALUES (
        v_deposit.user_id, 'deposit', 'deposit_wallet', v_deposit.final_amount, v_deposit.charge,
        v_new_balance, 'Deposit approved via ' || v_deposit.gateway_name, v_trx_ref
    );

    INSERT INTO public.notifications (user_id, title, message, type)
    VALUES (v_deposit.user_id, 'Deposit Approved', 'Your deposit of $' || v_deposit.final_amount || ' via ' || v_deposit.gateway_name || ' has been approved.', 'success');

    BEGIN
        SELECT referred_by INTO v_current_referrer FROM public.profiles WHERE id = v_deposit.user_id;
        FOR v_lvl IN SELECT * FROM public.referral_levels WHERE is_active = true ORDER BY level ASC LOOP
            EXIT WHEN v_current_referrer IS NULL;
            v_comm_amount := (v_deposit.final_amount * v_lvl.commission_percent) / 100.0;
            IF v_comm_amount > 0 THEN
                UPDATE public.profiles
                SET interest_wallet = interest_wallet + v_comm_amount, updated_at = NOW()
                WHERE id = v_current_referrer
                RETURNING interest_wallet INTO v_ref_post_bal;

                INSERT INTO public.referral_commissions (referrer_id, referee_id, level, amount, description)
                VALUES (v_current_referrer, v_deposit.user_id, v_lvl.level, v_comm_amount, 'Deposit commission Level ' || v_lvl.level);

                v_ref_trx_ref := 'REF-' || upper(substring(md5(random()::text) FROM 1 FOR 10));
                INSERT INTO public.transactions (
                    user_id, type, wallet, amount, charge, post_balance, description, trx_ref
                ) VALUES (
                    v_current_referrer, 'referral_commission', 'interest_wallet', v_comm_amount, 0.00,
                    v_ref_post_bal, 'Referral commission Level ' || v_lvl.level || ' from deposit', v_ref_trx_ref
                );
            END IF;
            SELECT referred_by INTO v_current_referrer FROM public.profiles WHERE id = v_current_referrer;
        END LOOP;
    EXCEPTION WHEN OTHERS THEN NULL;
    END;

    RETURN jsonb_build_object('success', true, 'message', 'Deposit approved successfully.');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 6.5 Approve Multi-Crypto Deposit RPC
CREATE OR REPLACE FUNCTION public.approve_crypto_deposit_rpc(
    p_deposit_id UUID,
    p_admin_id UUID,
    p_feedback TEXT DEFAULT 'Deposit confirmed & credited'
) RETURNS JSONB AS $$
DECLARE
    v_dep RECORD;
    v_sym TEXT;
    v_amt NUMERIC(28, 8);
    v_new_bal NUMERIC(28, 8);
    v_trx_ref TEXT;
BEGIN
    SELECT * INTO v_dep FROM public.deposits WHERE id = p_deposit_id FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('success', false, 'message', 'Deposit record not found.');
    END IF;
    IF v_dep.status != 'pending' THEN
        RETURN jsonb_build_object('success', false, 'message', 'Deposit is already processed.');
    END IF;

    v_sym := COALESCE(v_dep.crypto_symbol, 'USDT');
    v_amt := COALESCE(v_dep.crypto_amount, v_dep.final_amount, v_dep.amount);

    UPDATE public.deposits SET status = 'approved', admin_feedback = p_feedback, updated_at = NOW() WHERE id = p_deposit_id;

    INSERT INTO public.user_crypto_balances (user_id, symbol, balance)
    VALUES (v_dep.user_id, v_sym, v_amt)
    ON CONFLICT (user_id, symbol)
    DO UPDATE SET balance = public.user_crypto_balances.balance + EXCLUDED.balance, updated_at = NOW()
    RETURNING balance INTO v_new_bal;

    UPDATE public.profiles
    SET deposit_wallet = deposit_wallet + COALESCE(v_dep.final_amount, v_dep.amount), updated_at = NOW()
    WHERE id = v_dep.user_id;

    v_trx_ref := 'DEP-' || UPPER(SUBSTRING(md5(random()::text) FROM 1 FOR 10));
    INSERT INTO public.transactions (
        user_id, type, wallet, amount, charge, post_balance, description, trx_ref
    ) VALUES (
        v_dep.user_id, 'deposit', 'deposit_wallet', v_amt, COALESCE(v_dep.charge, 0),
        v_new_bal, 'Deposit approved for ' || v_amt || ' ' || v_sym, v_trx_ref
    );

    INSERT INTO public.notifications (user_id, title, message, type)
    VALUES (v_dep.user_id, 'Crypto Deposit Credited', 'Your deposit of ' || v_amt || ' ' || v_sym || ' has been approved and credited to your account.', 'success');

    RETURN jsonb_build_object('success', true, 'symbol', v_sym, 'amount', v_amt, 'new_balance', v_new_bal);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 6.6 Reject Deposit RPC
CREATE OR REPLACE FUNCTION public.reject_deposit_rpc(
    p_deposit_id UUID,
    p_admin_id UUID,
    p_feedback TEXT DEFAULT 'Rejected by admin'
) RETURNS JSONB AS $$
DECLARE
    v_deposit RECORD;
BEGIN
    SELECT * INTO v_deposit FROM public.deposits WHERE id = p_deposit_id FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('success', false, 'message', 'Deposit record not found.');
    END IF;
    IF v_deposit.status != 'pending' THEN
        RETURN jsonb_build_object('success', false, 'message', 'Deposit request is already processed.');
    END IF;

    UPDATE public.deposits SET status = 'rejected', admin_feedback = p_feedback, updated_at = NOW() WHERE id = p_deposit_id;

    INSERT INTO public.notifications (user_id, title, message, type)
    VALUES (v_deposit.user_id, 'Deposit Rejected', 'Your deposit request of $' || v_deposit.amount || ' was rejected: ' || p_feedback, 'danger');

    RETURN jsonb_build_object('success', true, 'message', 'Deposit rejected successfully.');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 6.7 Request Withdrawal RPC
CREATE OR REPLACE FUNCTION public.request_withdrawal_rpc(
    p_user_id UUID,
    p_wallet_type wallet_type,
    p_amount NUMERIC,
    p_method_name TEXT,
    p_account_details JSONB
) RETURNS JSONB AS $$
DECLARE
    v_current_bal NUMERIC;
    v_charge NUMERIC := 0.00;
    v_net_amount NUMERIC;
    v_method RECORD;
    v_withdrawal_id UUID;
    v_trx_ref TEXT;
BEGIN
    SELECT * INTO v_method FROM public.withdraw_methods WHERE name = p_method_name AND status = true;
    IF FOUND THEN
        v_charge := COALESCE(v_method.fixed_charge, 0) + ((p_amount * COALESCE(v_method.percent_charge, 0)) / 100.0);
    END IF;

    v_net_amount := p_amount - v_charge;
    IF v_net_amount <= 0 THEN
        RETURN jsonb_build_object('success', false, 'message', 'Withdrawal amount after charge must be greater than zero.');
    END IF;

    IF p_wallet_type = 'deposit_wallet' THEN
        SELECT deposit_wallet INTO v_current_bal FROM public.profiles WHERE id = p_user_id FOR UPDATE;
    ELSE
        SELECT interest_wallet INTO v_current_bal FROM public.profiles WHERE id = p_user_id FOR UPDATE;
    END IF;

    IF v_current_bal IS NULL OR v_current_bal < p_amount THEN
        RETURN jsonb_build_object('success', false, 'message', 'Insufficient wallet balance for withdrawal.');
    END IF;

    IF p_wallet_type = 'deposit_wallet' THEN
        UPDATE public.profiles SET deposit_wallet = deposit_wallet - p_amount, updated_at = NOW() WHERE id = p_user_id;
    ELSE
        UPDATE public.profiles SET interest_wallet = interest_wallet - p_amount, updated_at = NOW() WHERE id = p_user_id;
    END IF;

    INSERT INTO public.withdrawals (
        user_id, amount, charge, net_amount, method_name, account_details, wallet_type, status
    ) VALUES (
        p_user_id, p_amount, v_charge, v_net_amount, p_method_name, p_account_details, p_wallet_type, 'pending'
    ) RETURNING id INTO v_withdrawal_id;

    v_trx_ref := 'WTH-' || upper(substring(md5(random()::text) FROM 1 FOR 10));
    INSERT INTO public.transactions (
        user_id, type, wallet, amount, charge, post_balance, description, trx_ref
    ) VALUES (
        p_user_id, 'withdraw', p_wallet_type, p_amount, v_charge,
        (v_current_bal - p_amount), 'Withdrawal requested via ' || p_method_name, v_trx_ref
    );

    RETURN jsonb_build_object('success', true, 'message', 'Withdrawal request submitted successfully.', 'withdrawal_id', v_withdrawal_id);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 6.8 Approve & Reject Withdrawal RPCs
CREATE OR REPLACE FUNCTION public.approve_withdrawal_rpc(
    p_withdrawal_id UUID,
    p_admin_id UUID,
    p_feedback TEXT DEFAULT 'Withdrawal processed successfully'
) RETURNS JSONB AS $$
DECLARE
    v_withdraw RECORD;
BEGIN
    SELECT * INTO v_withdraw FROM public.withdrawals WHERE id = p_withdrawal_id FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('success', false, 'message', 'Withdrawal record not found.');
    END IF;
    IF v_withdraw.status != 'pending' THEN
        RETURN jsonb_build_object('success', false, 'message', 'Withdrawal request is already processed.');
    END IF;

    UPDATE public.withdrawals SET status = 'approved', admin_feedback = p_feedback, updated_at = NOW() WHERE id = p_withdrawal_id;

    INSERT INTO public.notifications (user_id, title, message, type)
    VALUES (v_withdraw.user_id, 'Withdrawal Approved', 'Your withdrawal request of $' || v_withdraw.net_amount || ' via ' || v_withdraw.method_name || ' has been processed.', 'success');

    RETURN jsonb_build_object('success', true, 'message', 'Withdrawal approved successfully.');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.reject_withdrawal_rpc(
    p_withdrawal_id UUID,
    p_admin_id UUID,
    p_feedback TEXT DEFAULT 'Rejected by admin'
) RETURNS JSONB AS $$
DECLARE
    v_withdraw RECORD;
    v_new_balance NUMERIC;
    v_trx_ref TEXT;
    v_target_wallet wallet_type;
BEGIN
    SELECT * INTO v_withdraw FROM public.withdrawals WHERE id = p_withdrawal_id FOR UPDATE;
    IF NOT FOUND THEN
        RETURN jsonb_build_object('success', false, 'message', 'Withdrawal record not found.');
    END IF;
    IF v_withdraw.status != 'pending' THEN
        RETURN jsonb_build_object('success', false, 'message', 'Withdrawal request is already processed.');
    END IF;

    v_target_wallet := COALESCE(v_withdraw.wallet_type, 'interest_wallet'::wallet_type);

    UPDATE public.withdrawals SET status = 'rejected', admin_feedback = p_feedback, updated_at = NOW() WHERE id = p_withdrawal_id;

    IF v_target_wallet = 'deposit_wallet' THEN
        UPDATE public.profiles SET deposit_wallet = deposit_wallet + v_withdraw.amount, updated_at = NOW()
        WHERE id = v_withdraw.user_id RETURNING deposit_wallet INTO v_new_balance;
    ELSE
        UPDATE public.profiles SET interest_wallet = interest_wallet + v_withdraw.amount, updated_at = NOW()
        WHERE id = v_withdraw.user_id RETURNING interest_wallet INTO v_new_balance;
    END IF;

    v_trx_ref := 'REF-' || upper(substring(md5(random()::text) FROM 1 FOR 10));
    INSERT INTO public.transactions (
        user_id, type, wallet, amount, charge, post_balance, description, trx_ref
    ) VALUES (
        v_withdraw.user_id, 'admin_adjustment', v_target_wallet, v_withdraw.amount, 0.00,
        v_new_balance, 'Withdrawal rejected & refunded: ' || p_feedback, v_trx_ref
    );

    INSERT INTO public.notifications (user_id, title, message, type)
    VALUES (v_withdraw.user_id, 'Withdrawal Rejected', 'Your withdrawal request of $' || v_withdraw.amount || ' was rejected and refunded: ' || p_feedback, 'danger');

    RETURN jsonb_build_object('success', true, 'message', 'Withdrawal rejected and refunded successfully.');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 6.9 Admin Adjust Balance & Credit Crypto Balance RPCs
CREATE OR REPLACE FUNCTION public.admin_adjust_balance_rpc(
    p_user_id UUID,
    p_target_wallet wallet_type,
    p_action TEXT,
    p_amount NUMERIC,
    p_remark TEXT DEFAULT 'Admin balance adjustment'
) RETURNS JSONB AS $$
DECLARE
    v_current_bal NUMERIC;
    v_new_bal NUMERIC;
    v_trx_ref TEXT;
BEGIN
    IF p_target_wallet = 'deposit_wallet' THEN
        SELECT deposit_wallet INTO v_current_bal FROM public.profiles WHERE id = p_user_id FOR UPDATE;
    ELSE
        SELECT interest_wallet INTO v_current_bal FROM public.profiles WHERE id = p_user_id FOR UPDATE;
    END IF;

    IF v_current_bal IS NULL THEN
        RETURN jsonb_build_object('success', false, 'message', 'User profile not found.');
    END IF;
    IF p_action = 'subtract' AND v_current_bal < p_amount THEN
        RETURN jsonb_build_object('success', false, 'message', 'User balance is insufficient for subtraction.');
    END IF;

    v_new_bal := CASE WHEN p_action = 'add' THEN v_current_bal + p_amount ELSE v_current_bal - p_amount END;

    IF p_target_wallet = 'deposit_wallet' THEN
        UPDATE public.profiles SET deposit_wallet = v_new_bal, updated_at = NOW() WHERE id = p_user_id;
    ELSE
        UPDATE public.profiles SET interest_wallet = v_new_bal, updated_at = NOW() WHERE id = p_user_id;
    END IF;

    v_trx_ref := 'ADM-' || upper(substring(md5(random()::text) FROM 1 FOR 10));
    INSERT INTO public.transactions (
        user_id, type, wallet, amount, charge, post_balance, description, trx_ref
    ) VALUES (
        p_user_id, 'admin_adjustment', p_target_wallet, p_amount, 0.00, v_new_bal, p_remark, v_trx_ref
    );

    RETURN jsonb_build_object('success', true, 'message', 'Balance updated successfully.', 'new_balance', v_new_bal);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.credit_user_crypto_balance(
    p_user_id UUID,
    p_symbol TEXT,
    p_amount NUMERIC(28, 8)
) RETURNS JSONB AS $$
DECLARE
    v_new_bal NUMERIC(28, 8);
BEGIN
    IF p_amount <= 0 THEN
        RETURN jsonb_build_object('success', false, 'message', 'Invalid deposit amount.');
    END IF;

    INSERT INTO public.user_crypto_balances (user_id, symbol, balance, locked_balance)
    VALUES (p_user_id, p_symbol, p_amount, 0)
    ON CONFLICT (user_id, symbol)
    DO UPDATE SET balance = public.user_crypto_balances.balance + EXCLUDED.balance, updated_at = NOW()
    RETURNING balance INTO v_new_bal;

    RETURN jsonb_build_object('success', true, 'symbol', p_symbol, 'new_balance', v_new_bal);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ==============================================================================
-- 7. ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.investment_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_investments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wallet_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deposits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.withdrawals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.referral_levels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.referral_commissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gateways ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.withdraw_methods ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crypto_currencies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_crypto_balances ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.kyc_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_settings ENABLE ROW LEVEL SECURITY;

-- Profiles
DROP POLICY IF EXISTS "Users can view profiles" ON public.profiles;
CREATE POLICY "Users can view profiles" ON public.profiles
    FOR SELECT USING (auth.uid() = id OR auth.uid() = referred_by OR public.is_admin());

DROP POLICY IF EXISTS "Users and admins can update profile" ON public.profiles;
CREATE POLICY "Users and admins can update profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id OR public.is_admin());

-- Investment Plans
DROP POLICY IF EXISTS "Public plans are viewable by everyone" ON public.investment_plans;
CREATE POLICY "Public plans are viewable by everyone" ON public.investment_plans
    FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admins can manage investment_plans" ON public.investment_plans;
CREATE POLICY "Admins can manage investment_plans" ON public.investment_plans
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- User Investments
DROP POLICY IF EXISTS "Users and admins can view investments" ON public.user_investments;
CREATE POLICY "Users and admins can view investments" ON public.user_investments
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Users and admins can insert investments" ON public.user_investments;
CREATE POLICY "Users and admins can insert investments" ON public.user_investments
    FOR INSERT WITH CHECK (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Admins can manage user_investments" ON public.user_investments;
CREATE POLICY "Admins can manage user_investments" ON public.user_investments
    FOR ALL USING (public.is_admin());

-- Transactions
DROP POLICY IF EXISTS "Users can view own transactions" ON public.transactions;
CREATE POLICY "Users can view own transactions" ON public.transactions
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Admins can manage transactions" ON public.transactions;
CREATE POLICY "Admins can manage transactions" ON public.transactions
    FOR ALL USING (public.is_admin());

-- Wallet Transactions
DROP POLICY IF EXISTS "Users and admins view wallet transactions" ON public.wallet_transactions;
CREATE POLICY "Users and admins view wallet transactions" ON public.wallet_transactions
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Users and admins insert wallet transactions" ON public.wallet_transactions;
CREATE POLICY "Users and admins insert wallet transactions" ON public.wallet_transactions
    FOR INSERT WITH CHECK (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage wallet transactions" ON public.wallet_transactions;
CREATE POLICY "Admins manage wallet transactions" ON public.wallet_transactions
    FOR ALL USING (public.is_admin());

-- Deposits
DROP POLICY IF EXISTS "Users and admins can view deposits" ON public.deposits;
CREATE POLICY "Users and admins can view deposits" ON public.deposits
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Users and admins can create deposits" ON public.deposits;
CREATE POLICY "Users and admins can create deposits" ON public.deposits
    FOR INSERT WITH CHECK (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Admins can update deposits" ON public.deposits;
CREATE POLICY "Admins can update deposits" ON public.deposits
    FOR UPDATE USING (public.is_admin() OR auth.uid() = user_id);

-- Withdrawals
DROP POLICY IF EXISTS "Users and admins can view withdrawals" ON public.withdrawals;
CREATE POLICY "Users and admins can view withdrawals" ON public.withdrawals
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Users and admins can create withdrawals" ON public.withdrawals;
CREATE POLICY "Users and admins can create withdrawals" ON public.withdrawals
    FOR INSERT WITH CHECK (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Admins can update withdrawals" ON public.withdrawals;
CREATE POLICY "Admins can update withdrawals" ON public.withdrawals
    FOR UPDATE USING (public.is_admin());

-- Referral Levels & Commissions
DROP POLICY IF EXISTS "Public referral levels read" ON public.referral_levels;
CREATE POLICY "Public referral levels read" ON public.referral_levels
    FOR SELECT USING (is_active = true OR public.is_admin());

DROP POLICY IF EXISTS "Admins full access referral levels" ON public.referral_levels;
CREATE POLICY "Admins full access referral levels" ON public.referral_levels
    FOR ALL USING (public.is_admin());

DROP POLICY IF EXISTS "Users can view own referral commissions" ON public.referral_commissions;
CREATE POLICY "Users can view own referral commissions" ON public.referral_commissions
    FOR SELECT USING (auth.uid() = referrer_id OR public.is_admin());

-- Gateways & Withdraw Methods
DROP POLICY IF EXISTS "Public gateways read" ON public.gateways;
CREATE POLICY "Public gateways read" ON public.gateways
    FOR SELECT USING (status = true OR public.is_admin());

DROP POLICY IF EXISTS "Admins full access gateways" ON public.gateways;
CREATE POLICY "Admins full access gateways" ON public.gateways
    FOR ALL USING (public.is_admin());

DROP POLICY IF EXISTS "Public withdraw methods read" ON public.withdraw_methods;
CREATE POLICY "Public withdraw methods read" ON public.withdraw_methods
    FOR SELECT USING (status = true OR public.is_admin());

DROP POLICY IF EXISTS "Admins full access withdraw methods" ON public.withdraw_methods;
CREATE POLICY "Admins full access withdraw methods" ON public.withdraw_methods
    FOR ALL USING (public.is_admin());

-- Crypto Currencies & Balances
DROP POLICY IF EXISTS "Public crypto currencies read" ON public.crypto_currencies;
CREATE POLICY "Public crypto currencies read" ON public.crypto_currencies
    FOR SELECT USING (is_active = true OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage currencies" ON public.crypto_currencies;
CREATE POLICY "Admins manage currencies" ON public.crypto_currencies
    FOR ALL USING (public.is_admin());

DROP POLICY IF EXISTS "Users can read own crypto balances" ON public.user_crypto_balances;
CREATE POLICY "Users can read own crypto balances" ON public.user_crypto_balances
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage user crypto balances" ON public.user_crypto_balances;
CREATE POLICY "Admins manage user crypto balances" ON public.user_crypto_balances
    FOR ALL USING (public.is_admin());

-- KYC Requests
DROP POLICY IF EXISTS "Users and admins can view kyc requests" ON public.kyc_requests;
CREATE POLICY "Users and admins can view kyc requests" ON public.kyc_requests
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Users and admins can create kyc requests" ON public.kyc_requests;
CREATE POLICY "Users and admins can create kyc requests" ON public.kyc_requests
    FOR INSERT WITH CHECK (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Admins full access kyc requests" ON public.kyc_requests;
CREATE POLICY "Admins full access kyc requests" ON public.kyc_requests
    FOR ALL USING (public.is_admin());

-- Notifications
DROP POLICY IF EXISTS "Users view own notifications" ON public.notifications;
CREATE POLICY "Users view own notifications" ON public.notifications
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Users update own notifications" ON public.notifications;
CREATE POLICY "Users update own notifications" ON public.notifications
    FOR UPDATE USING (auth.uid() = user_id OR public.is_admin());

-- Blogs & Settings
DROP POLICY IF EXISTS "Public blogs read" ON public.blogs;
CREATE POLICY "Public blogs read" ON public.blogs
    FOR SELECT USING (is_published = true OR public.is_admin());

DROP POLICY IF EXISTS "Admins full access blogs" ON public.blogs;
CREATE POLICY "Admins full access blogs" ON public.blogs
    FOR ALL USING (public.is_admin());

DROP POLICY IF EXISTS "Public site settings read" ON public.site_settings;
CREATE POLICY "Public site settings read" ON public.site_settings
    FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admins full access site settings" ON public.site_settings;
CREATE POLICY "Admins full access site settings" ON public.site_settings
    FOR ALL USING (public.is_admin());

DROP POLICY IF EXISTS "Public system settings read" ON public.system_settings;
CREATE POLICY "Public system settings read" ON public.system_settings
    FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admins full access system settings" ON public.system_settings;
CREATE POLICY "Admins full access system settings" ON public.system_settings
    FOR ALL USING (public.is_admin());

-- ==============================================================================
-- 8. PERFORMANCE INDEXES
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_user_investments_user_id ON public.user_investments(user_id);
CREATE INDEX IF NOT EXISTS idx_user_investments_active_next_payout ON public.user_investments(next_payout_at) WHERE status = 'active';
CREATE INDEX IF NOT EXISTS idx_transactions_user_id_created ON public.transactions(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_wallet_transactions_user_id_created ON public.wallet_transactions(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_deposits_user_id_status ON public.deposits(user_id, status);
CREATE INDEX IF NOT EXISTS idx_withdrawals_user_id_status ON public.withdrawals(user_id, status);
CREATE INDEX IF NOT EXISTS idx_withdrawals_qr_code ON public.withdrawals(user_id) WHERE qr_code_url IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_gateways_status ON public.gateways(status) WHERE status = true;
CREATE INDEX IF NOT EXISTS idx_user_crypto_balances_user ON public.user_crypto_balances(user_id);
CREATE INDEX IF NOT EXISTS idx_user_crypto_balances_symbol ON public.user_crypto_balances(symbol);

-- ==============================================================================
-- 9. STORAGE BUCKETS & RLS POLICIES
-- ==============================================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
    ('deposit-proofs', 'deposit-proofs', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp', 'application/pdf']),
    ('kyc-documents',  'kyc-documents',  true, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp', 'application/pdf']),
    ('payout-qrcodes', 'payout-qrcodes', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'])
ON CONFLICT (id) DO UPDATE SET
    public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Public read app storage buckets" ON storage.objects;
CREATE POLICY "Public read app storage buckets" ON storage.objects
    FOR SELECT USING (bucket_id IN ('deposit-proofs', 'kyc-documents', 'payout-qrcodes'));

DROP POLICY IF EXISTS "Authenticated upload to app storage buckets" ON storage.objects;
CREATE POLICY "Authenticated upload to app storage buckets" ON storage.objects
    FOR INSERT WITH CHECK (
        bucket_id IN ('deposit-proofs', 'kyc-documents', 'payout-qrcodes')
        AND auth.role() = 'authenticated'
    );

DROP POLICY IF EXISTS "Users update own storage objects" ON storage.objects;
CREATE POLICY "Users update own storage objects" ON storage.objects
    FOR UPDATE USING (
        bucket_id IN ('deposit-proofs', 'kyc-documents', 'payout-qrcodes')
        AND (auth.uid()::text = (storage.foldername(name))[1] OR public.is_admin())
    );

DROP POLICY IF EXISTS "Users delete own storage objects" ON storage.objects;
CREATE POLICY "Users delete own storage objects" ON storage.objects
    FOR DELETE USING (
        bucket_id IN ('deposit-proofs', 'kyc-documents', 'payout-qrcodes')
        AND (auth.uid()::text = (storage.foldername(name))[1] OR public.is_admin())
    );

-- ==============================================================================
-- 10. KEEP RENDER AWAKE (pg_cron + pg_net every 10 minutes)
-- Render free instances spin down after 15 minutes of inactivity.
-- ==============================================================================
CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;

DO $$
BEGIN
    PERFORM cron.unschedule('keep-render-awake');
EXCEPTION WHEN OTHERS THEN
    NULL;
END $$;

SELECT cron.schedule(
    'keep-render-awake',
    '*/10 * * * *',
    $$
    SELECT net.http_get(
        url := 'https://alphaseets.onrender.com',
        timeout_milliseconds := 10000
    );
    $$
);

-- ==============================================================================
-- 11. BACKFILL EXISTING auth.users INTO public.profiles & SYNC ADMIN ROLES
-- Ensures any users who registered before setup.sql ran appear in /admin/users.
-- ==============================================================================
INSERT INTO public.profiles (id, email, full_name, username, role)
SELECT
    u.id,
    u.email,
    COALESCE(u.raw_user_meta_data->>'full_name', split_part(u.email, '@', 1)),
    COALESCE(u.raw_user_meta_data->>'username', split_part(u.email, '@', 1) || '_' || substring(md5(u.id::text) FROM 1 FOR 4)),
    CASE
        WHEN COALESCE(u.raw_user_meta_data->>'role', u.raw_app_meta_data->>'role', 'user') = 'admin' THEN 'admin'::public.user_role
        ELSE 'user'::public.user_role
    END
FROM auth.users u
WHERE NOT EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = u.id)
ON CONFLICT (id) DO NOTHING;

-- Sync admin role both ways between public.profiles and auth.users
UPDATE public.profiles p
SET role = 'admin'::public.user_role
FROM auth.users u
WHERE p.id = u.id
  AND (u.raw_user_meta_data->>'role' = 'admin' OR u.raw_app_meta_data->>'role' = 'admin')
  AND p.role != 'admin'::public.user_role;

UPDATE auth.users u
SET raw_user_meta_data = jsonb_set(COALESCE(u.raw_user_meta_data, '{}'::jsonb), '{role}', '"admin"'::jsonb),
    raw_app_meta_data  = jsonb_set(COALESCE(u.raw_app_meta_data,  '{}'::jsonb), '{role}', '"admin"'::jsonb)
FROM public.profiles p
WHERE p.id = u.id AND p.role = 'admin'::public.user_role;

-- ==============================================================================
-- 12. SCHEMA & TABLE GRANTS FOR SUPABASE API ROLES (RLS enforces row access)
-- Fixes "permission denied for table profiles / investment_plans"
-- ==============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated, service_role;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO anon;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT EXECUTE ON FUNCTIONS TO anon, authenticated, service_role;

-- ==============================================================================
-- 13. SUPPORT TICKETS / USER MESSAGING TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.support_tickets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'open',
    admin_reply TEXT,
    replied_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_support_tickets_user ON public.support_tickets(user_id);
CREATE INDEX IF NOT EXISTS idx_support_tickets_status ON public.support_tickets(status, created_at DESC);

ALTER TABLE public.support_tickets ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can create support tickets" ON public.support_tickets;
CREATE POLICY "Anyone can create support tickets" ON public.support_tickets
    FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Users view own support tickets" ON public.support_tickets;
CREATE POLICY "Users view own support tickets" ON public.support_tickets
    FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage support tickets" ON public.support_tickets;
CREATE POLICY "Admins manage support tickets" ON public.support_tickets
    FOR ALL USING (public.is_admin());

GRANT SELECT, INSERT, UPDATE, DELETE ON public.support_tickets TO authenticated, service_role;
GRANT INSERT ON public.support_tickets TO anon;

