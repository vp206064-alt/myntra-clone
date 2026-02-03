-- 1. Create the Database
IF NOT EXISTS(SELECT * FROM sys.databases WHERE name = 'MyntraCloneDB')
BEGIN
    CREATE DATABASE MyntraCloneDB;
END
GO

USE MyntraCloneDB;
GO

-- 2. Create the Products Table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Products]') AND type in (N'U'))
BEGIN
    CREATE TABLE Products (
        Id INT PRIMARY KEY IDENTITY(1,1),
        Brand NVARCHAR(100) NOT NULL,
        Name NVARCHAR(200) NOT NULL,
        Price DECIMAL(18,2) NOT NULL,
        ImageUrl NVARCHAR(MAX)
    );
END
GO

-- 3. Insert Data (Nike, Levis, Adidas, Tissot)
TRUNCATE TABLE Products;

INSERT INTO Products (Brand, Name, Price, ImageUrl) VALUES 
('Nike', 'Red Sportswear', 1299, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80'),
('Levis', 'Blue Denim Jeans', 2599, 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80'),
('Adidas', 'Running Shoes', 3500, 'https://images.unsplash.com/photo-1520256862855-398228c41684?w=500&q=80'),
('Tissot', 'Tradition Chronograph', 32000, 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=500&q=80');

-- 4. Show the result
SELECT * FROM Products;