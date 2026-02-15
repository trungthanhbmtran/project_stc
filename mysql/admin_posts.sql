-- MySQL dump 10.13  Distrib 8.0.34, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: admin_departments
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
-- Table structure for table `hmr_department_missions`
--
CREATE DATABASE IF NOT EXISTS admin_posts;
USE admin_posts;

-- DROP TABLE IF EXISTS `hmr_department_missions`;
-- /*!40101 SET @saved_cs_client     = @@character_set_client */;
-- /*!50503 SET character_set_client = utf8mb4 */;
-- CREATE TABLE `hmr_department_missions` (
--   `id` int NOT NULL AUTO_INCREMENT,
--   `department_id` longtext NOT NULL,
--   `position_id` int NOT NULL,
--   `description` varchar(255) NOT NULL,
--   `decideCreated` longtext,
--   `createdAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
--   `updatedAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
--   PRIMARY KEY (`id`)
-- ) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
-- /*!40101 SET character_set_client = @saved_cs_client */;

-- --
-- -- Dumping data for table `hmr_department_missions`
-- --

-- LOCK TABLES `hmr_department_missions` WRITE;
-- /*!40000 ALTER TABLE `hmr_department_missions` DISABLE KEYS */;
-- INSERT INTO `hmr_department_missions` VALUES (1,'13',1,'\"Nhiệm vụ giám đốc\"',NULL,'2023-12-03 12:13:01','2023-12-03 12:13:01'),(2,'13',2,'\"Nhiệm vụ của phó giám đốc\"',NULL,'2023-12-03 12:15:13','2023-12-03 12:15:13'),(3,'13',2,'\"Nhiệm vụ phó giám đốc 2\"',NULL,'2023-12-03 12:18:18','2023-12-03 12:18:18'),(4,'13',2,'\"Nhiệm vụ cho phó giám đốc 3\"',NULL,'2023-12-03 12:41:37','2023-12-03 12:41:37'),(5,'21',3,'\"Giám sát công tác chung của đơn vị\"',NULL,'2023-12-03 12:50:16','2023-12-03 12:50:16'),(6,'21',4,'\"Giám sát lĩnh vực đo đạc\"',NULL,'2023-12-03 12:50:30','2023-12-03 12:50:30'),(7,'21',5,'\"Tham mưu văn bản\"',NULL,'2023-12-03 12:53:13','2023-12-03 12:53:13'),(8,'22',3,'\"Phân nhiệm vụ \"','[\"files/bÃÂ¡o giÃÂ¡ ghÃ¡ÂºÂ¿.xlsx\"]','2023-12-03 14:13:28','2023-12-03 14:13:28');
-- /*!40000 ALTER TABLE `hmr_department_missions` ENABLE KEYS */;
-- UNLOCK TABLES;

-- --
-- -- Table structure for table `hmr_type_departments`
-- --

-- DROP TABLE IF EXISTS `hmr_type_departments`;
-- /*!40101 SET @saved_cs_client     = @@character_set_client */;
-- /*!50503 SET character_set_client = utf8mb4 */;
-- CREATE TABLE `hmr_type_departments` (
--   `id` int NOT NULL AUTO_INCREMENT,
--   `name` varchar(255) NOT NULL,
--   `description` text,
--   `createdAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
--   `updatedAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
--   PRIMARY KEY (`id`)
-- ) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
-- /*!40101 SET character_set_client = @saved_cs_client */;

-- --
-- -- Dumping data for table `hmr_type_departments`
-- --

-- LOCK TABLES `hmr_type_departments` WRITE;
-- /*!40000 ALTER TABLE `hmr_type_departments` DISABLE KEYS */;
-- INSERT INTO `hmr_type_departments` VALUES (1,'Phòng/ Ban tham mưu','chuyên môn','2023-11-25 16:08:30','2023-11-25 16:08:30'),(2,'Chuyên môn','chuyên môn','2023-11-25 16:10:39','2023-11-25 16:10:39');
-- /*!40000 ALTER TABLE `hmr_type_departments` ENABLE KEYS */;
-- UNLOCK TABLES;

-- --
-- -- Table structure for table `hrm_departments`
-- --

-- DROP TABLE IF EXISTS `hrm_departments`;
-- /*!40101 SET @saved_cs_client     = @@character_set_client */;
-- /*!50503 SET character_set_client = utf8mb4 */;
-- CREATE TABLE `hrm_departments` (
--   `id` int NOT NULL AUTO_INCREMENT,
--   `name` varchar(255) NOT NULL,
--   `description` text,
--   `decideCreated` longtext,
--   `createdAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
--   `updatedAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
--   `typeDepartment` int DEFAULT NULL,
--   `parentDepartment` int DEFAULT NULL,
--   PRIMARY KEY (`id`)
-- ) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
-- /*!40101 SET character_set_client = @saved_cs_client */;

-- --
-- -- Dumping data for table `hrm_departments`
-- --

-- LOCK TABLES `hrm_departments` WRITE;
-- /*!40000 ALTER TABLE `hrm_departments` DISABLE KEYS */;
-- INSERT INTO `hrm_departments` VALUES (1,'Sở Tài nguyên và Môi trường tỉnh Đắk Lắk','Tham mưu UBND','[\"files/files/bao gia _ Cao Dang BK Tay Nguyen.docx\",\"files/files/DANG-KY-THI-DUA 2024   CA NHAN.doc\"]','2023-11-26 12:56:47','2023-11-26 12:56:47',NULL,NULL),(2,'Văn phòng Sở','Tham mưu Ban giám đốc','[\"files/files/bao gia _ Cao Dang BK Tay Nguyen.docx\",\"files/files/DANG-KY-THI-DUA 2024   CA NHAN.doc\"]','2023-11-26 13:25:16','2023-11-26 13:25:16',1,1),(3,'Văn phòng đăng ký đất đai','UBND tỉnh Đắk Lắk ban hành Quyết định số 2872/QĐ-UBND, ngày 29/10/2015 về việc thành lập Văn phòng đăng ký đất đai (VPĐKĐĐ) trực thuộc Sở Tài nguyên và Môi trường. Theo đó, VPĐKĐĐ được thành lập trên cơ sở hợp nhất Văn phòng đăng ký quyền sử dụng đất tỉnh thuộc Sở Tài nguyên và Môi trường và 15 Văn phòng đăng ký quyền sử dụng đất thuộc phòng Tài nguyên và Môi trường các huyện, thị xã, thành phố. VPĐKĐĐ là đơn vị sự nghiệp công lập, có tư cách pháp nhân, có con dấu và được mở tài khoản theo quy định của pháp luật. VPĐKĐĐ có trụ sở chính đặt tại 46 Phan Bội Châu, thành phố Buôn Ma Thuột và 15 Chi nhánh đặt tại các huyện, thị xã, thành phố','[\"files/files/bao gia _ Cao Dang BK Tay Nguyen.docx\",\"files/files/DANG-KY-THI-DUA 2024   CA NHAN.doc\"]','2023-11-26 13:26:16','2023-11-26 13:26:16',1,1);
-- /*!40000 ALTER TABLE `hrm_departments` ENABLE KEYS */;
-- UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2023-12-20 14:24:10
