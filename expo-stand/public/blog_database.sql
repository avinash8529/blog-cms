/* ---------------------------------------------------------
   DATABASE: db_Expo
   FULL SCHEMA SCRIPT (AZURE SQL COMPATIBLE)
   Author: Your Name
   --------------------------------------------------------- */

-------------------------------------------------------------
-- 1. CREATE DATABASE
-------------------------------------------------------------
CREATE DATABASE db_Expo;
GO

USE db_Expo;
GO


-------------------------------------------------------------
-- 2. TABLE: Users
-------------------------------------------------------------
CREATE TABLE [dbo].[Users] (
    [Id] INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    [Name] NVARCHAR(100) NOT NULL,
    [Email] NVARCHAR(100) NOT NULL UNIQUE,
    [PasswordHash] NVARCHAR(255) NOT NULL,
    [Role] NVARCHAR(20) NOT NULL,
    [CreatedAt] DATETIME NOT NULL DEFAULT GETDATE(),
    [UpdatedAt] DATETIME NULL
);
GO


-------------------------------------------------------------
-- 3. TABLE: Categories
-------------------------------------------------------------
CREATE TABLE [dbo].[Categories] (
    [Id] INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    [Name] NVARCHAR(100) NOT NULL,
    [Slug] NVARCHAR(100) NOT NULL UNIQUE,
    [CreatedAt] DATETIME NOT NULL DEFAULT GETDATE(),
    [UpdatedAt] DATETIME NULL
);
GO


-------------------------------------------------------------
-- 4. TABLE: Tags
-------------------------------------------------------------
CREATE TABLE [dbo].[Tags] (
    [Id] INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    [Name] NVARCHAR(100) NOT NULL,
    [Slug] NVARCHAR(100) NOT NULL UNIQUE,
    [CreatedAt] DATETIME NOT NULL DEFAULT GETDATE(),
    [UpdatedAt] DATETIME NULL
);
GO


-------------------------------------------------------------
-- 5. TABLE: Blogs
-------------------------------------------------------------
CREATE TABLE [dbo].[Blogs] (
    [Id] INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    [Title] NVARCHAR(255) NOT NULL,
    [Slug] NVARCHAR(255) NOT NULL UNIQUE,
    [Thumbnail] NVARCHAR(255) NULL,
    [CategoryId] INT NOT NULL,
    [Excerpt] NVARCHAR(MAX) NULL,
    [Content] NVARCHAR(MAX) NOT NULL,
    [AuthorId] INT NULL,
    [Status] BIT NULL,
    [CreatedAt] DATETIME NOT NULL DEFAULT GETDATE(),
    [UpdatedAt] DATETIME NULL,

    CONSTRAINT FK_Blogs_Category FOREIGN KEY (CategoryId)
        REFERENCES Categories(Id),

    CONSTRAINT FK_Blogs_User FOREIGN KEY (AuthorId)
        REFERENCES Users(Id)
);
GO


-------------------------------------------------------------
-- 6. TABLE: BlogTags (Many-to-Many)
-------------------------------------------------------------
CREATE TABLE [dbo].[BlogTags] (
    [BlogId] INT NOT NULL,
    [TagId] INT NOT NULL,

    CONSTRAINT PK_BlogTags PRIMARY KEY (BlogId, TagId),

    CONSTRAINT FK_BlogTags_Blog FOREIGN KEY (BlogId)
        REFERENCES Blogs(Id),

    CONSTRAINT FK_BlogTags_Tag FOREIGN KEY (TagId)
        REFERENCES Tags(Id)
);
GO


-------------------------------------------------------------
-- 7. TABLE: Comment (Supports Replies)
-------------------------------------------------------------
CREATE TABLE [dbo].[Comment] (
    [Id] INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    [Content] NVARCHAR(MAX) NOT NULL,
    [BlogId] INT NOT NULL,
    [ParentCommentId] INT NULL,
    [AuthorId] INT NOT NULL,
    [CreatedAt] DATETIME2 NOT NULL DEFAULT SYSDATETIME(),

    CONSTRAINT FK_Comment_Blog FOREIGN KEY (BlogId)
        REFERENCES Blogs(Id),

    CONSTRAINT FK_Comment_Author FOREIGN KEY (AuthorId)
        REFERENCES Users(Id),

    CONSTRAINT FK_Comment_Parent FOREIGN KEY (ParentCommentId)
        REFERENCES Comment(Id)
);
GO


-------------------------------------------------------------
-- DATABASE SCHEMA CREATED SUCCESSFULLY
-------------------------------------------------------------
PRINT 'Database Schema Created Successfully!';
GO
