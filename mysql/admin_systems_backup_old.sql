-- MySQL dump 10.13  Distrib 8.0.34, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: admin_systems
-- ------------------------------------------------------
-- Server version	8.2.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `hmr_users`
--
CREATE DATABASE IF NOT EXISTS admin_systems;
USE admin_systems;

DROP TABLE IF EXISTS `hmr_users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hmr_users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_nv` int NOT NULL,
  `groupid` int NOT NULL,
  `UserName` varchar(30) NOT NULL,
  `Pass` varchar(400) DEFAULT NULL,
  `updatedAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `donvi_thaotac` int DEFAULT '1',
  `createdAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `status` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hmr_users`
--

LOCK TABLES `hmr_users` WRITE;
/*!40000 ALTER TABLE `hmr_users` DISABLE KEYS */;
INSERT INTO `hmr_users` VALUES (1,10,1,'thanh123@gmail.com','thanh123','2023-12-04 01:49:22',21,NULL,1),(9,12,1,'phucmv@gmail.com','123456','2023-12-04 01:49:22',21,NULL,1),(10,13,1,'loitm@gmail.com','123456','2023-12-04 01:50:51',23,NULL,1),(11,14,1,'phuonghx@gmail.com','123456','2023-12-03 15:15:49',21,NULL,0),(12,15,1,'hungpk@gmail.com','123456','2023-12-04 01:50:51',23,NULL,0),(13,10,1,'liennt@gmail.com','123456','2023-12-03 15:15:49',21,'2023-11-26 15:58:39',0);
/*!40000 ALTER TABLE `hmr_users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `hrm_grouproles`
--

DROP TABLE IF EXISTS `hrm_grouproles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hrm_grouproles` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `createdAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `status` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hrm_grouproles`
--

LOCK TABLES `hrm_grouproles` WRITE;
/*!40000 ALTER TABLE `hrm_grouproles` DISABLE KEYS */;
INSERT INTO `hrm_grouproles` VALUES (1,'Quản lý điều hành','2023-12-06 02:55:37','2023-12-06 02:55:37',1),(2,'Biên tập ','2023-12-06 02:57:00','2023-12-06 02:57:00',1),(3,'Kiểm duyệt thông tin','2023-12-06 02:57:25','2023-12-06 02:57:25',1);
/*!40000 ALTER TABLE `hrm_grouproles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `hrm_roles`
--

DROP TABLE IF EXISTS `hrm_roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hrm_roles` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `groupid` int NOT NULL,
  `status` tinyint(1) DEFAULT '1',
  `createdAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hrm_roles`
--

LOCK TABLES `hrm_roles` WRITE;
/*!40000 ALTER TABLE `hrm_roles` DISABLE KEYS */;
INSERT INTO `hrm_roles` VALUES (1,'Thao tác đóng ',0,1,'2023-12-06 03:58:25','2023-12-06 03:58:25'),(2,'thao tác sửa',0,1,'2023-12-06 07:28:35','2023-12-06 07:28:35');
/*!40000 ALTER TABLE `hrm_roles` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2023-12-20 14:23:28
