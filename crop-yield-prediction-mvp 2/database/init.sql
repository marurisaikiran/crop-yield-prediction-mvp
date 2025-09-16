-- Database initialization script for Crop Yield Prediction Platform
-- This script creates the initial database structure

-- Create database (if running manually)
-- CREATE DATABASE crop_yield_db;

-- Connect to the database
\c crop_yield_db;

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Create custom types
CREATE TYPE crop_type AS ENUM (
    'rice', 'wheat', 'maize', 'sugarcane', 'cotton',
    'groundnut', 'sunflower', 'sesame', 'mustard',
    'turmeric', 'ginger', 'onion', 'potato', 'tomato'
);

CREATE TYPE soil_type AS ENUM (
    'alluvial', 'red', 'laterite', 'coastal_saline',
    'black', 'forest', 'hill_soils'
);

CREATE TYPE language_code AS ENUM ('en', 'hi', 'or');

-- Create tables

-- Farmers table
CREATE TABLE farmers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    farmer_id VARCHAR(50) UNIQUE NOT NULL,
    phone_number VARCHAR(15) UNIQUE NOT NULL,
    name VARCHAR(100),
    preferred_language language_code DEFAULT 'en',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_active BOOLEAN DEFAULT true
);

-- Farm locations table
CREATE TABLE farm_locations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    farmer_id UUID REFERENCES farmers(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    area_hectares DECIMAL(10, 2),
    soil_type soil_type NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crop records table
CREATE TABLE crop_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    farmer_id UUID REFERENCES farmers(id) ON DELETE CASCADE,
    location_id UUID REFERENCES farm_locations(id) ON DELETE CASCADE,
    crop_type crop_type NOT NULL,
    planting_date DATE,
    expected_harvest_date DATE,
    area_planted DECIMAL(10, 2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Weather data table
CREATE TABLE weather_data (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    location_id UUID REFERENCES farm_locations(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    temperature_max DECIMAL(5, 2),
    temperature_min DECIMAL(5, 2),
    humidity DECIMAL(5, 2),
    rainfall DECIMAL(7, 2),
    wind_speed DECIMAL(6, 2),
    pressure DECIMAL(8, 2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(location_id, date)
);

-- Predictions table
CREATE TABLE predictions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    farmer_id UUID REFERENCES farmers(id) ON DELETE CASCADE,
    crop_record_id UUID REFERENCES crop_records(id) ON DELETE CASCADE,
    predicted_yield DECIMAL(10, 2) NOT NULL,
    confidence_score DECIMAL(5, 4) NOT NULL,
    model_version VARCHAR(50),
    prediction_factors JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Actual yields table (for model training and validation)
CREATE TABLE actual_yields (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    crop_record_id UUID REFERENCES crop_records(id) ON DELETE CASCADE,
    actual_yield DECIMAL(10, 2) NOT NULL,
    harvest_date DATE,
    quality_grade VARCHAR(20),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- OTP verification table
CREATE TABLE otp_verification (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    phone_number VARCHAR(15) NOT NULL,
    otp_code VARCHAR(6) NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    is_verified BOOLEAN DEFAULT false,
    attempts INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User sessions table
CREATE TABLE user_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    farmer_id UUID REFERENCES farmers(id) ON DELETE CASCADE,
    access_token_hash VARCHAR(255) NOT NULL,
    refresh_token_hash VARCHAR(255),
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_accessed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_farmers_farmer_id ON farmers(farmer_id);
CREATE INDEX idx_farmers_phone ON farmers(phone_number);
CREATE INDEX idx_farm_locations_farmer ON farm_locations(farmer_id);
CREATE INDEX idx_crop_records_farmer ON crop_records(farmer_id);
CREATE INDEX idx_crop_records_location ON crop_records(location_id);
CREATE INDEX idx_weather_data_location_date ON weather_data(location_id, date);
CREATE INDEX idx_predictions_farmer ON predictions(farmer_id);
CREATE INDEX idx_predictions_crop_record ON predictions(crop_record_id);
CREATE INDEX idx_otp_phone_expires ON otp_verification(phone_number, expires_at);
CREATE INDEX idx_sessions_farmer ON user_sessions(farmer_id);
CREATE INDEX idx_sessions_expires ON user_sessions(expires_at);

-- Create triggers for updated_at columns
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_farmers_updated_at BEFORE UPDATE ON farmers
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_farm_locations_updated_at BEFORE UPDATE ON farm_locations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_crop_records_updated_at BEFORE UPDATE ON crop_records
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data for development
INSERT INTO farmers (farmer_id, phone_number, name, preferred_language) VALUES
('OF001', '+919876543210', 'राम कुमार', 'hi'),
('OF002', '+919876543211', 'Sita Devi', 'en'),
('OF003', '+919876543212', 'ମୁକେଶ ପଟ୍ଟନାୟକ', 'or');

-- Grant permissions (adjust as needed)
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO crop_user;
-- GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO crop_user;