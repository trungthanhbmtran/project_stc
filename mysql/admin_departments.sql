-- MySQL dump 10.13  Distrib 8.0.34, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: admin_departments
-- ------------------------------------------------------
-- Server version	8.3.0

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
-- Table structure for table `department_association`
--
CREATE DATABASE IF NOT EXISTS admin_departments;
USE admin_departments;

DROP TABLE IF EXISTS `department_association`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `department_association` (
  `association_id` int NOT NULL,
  `parent_department_id` int DEFAULT NULL,
  `child_department_id` int DEFAULT NULL,
  PRIMARY KEY (`association_id`),
  KEY `parent_department_id` (`parent_department_id`),
  KEY `child_department_id` (`child_department_id`),
  CONSTRAINT `department_association_ibfk_1` FOREIGN KEY (`parent_department_id`) REFERENCES `hrm_departments` (`id`),
  CONSTRAINT `department_association_ibfk_2` FOREIGN KEY (`child_department_id`) REFERENCES `hrm_departments` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `department_association`
--

LOCK TABLES `department_association` WRITE;
/*!40000 ALTER TABLE `department_association` DISABLE KEYS */;
/*!40000 ALTER TABLE `department_association` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `hmr_department_missions`
--

DROP TABLE IF EXISTS `hmr_department_missions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hmr_department_missions` (
  `id` int NOT NULL AUTO_INCREMENT,
  `department_id` longtext NOT NULL,
  `position_id` int NOT NULL,
  `description` varchar(255) NOT NULL,
  `decideCreated` longtext,
  `createdAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hmr_department_missions`
--

LOCK TABLES `hmr_department_missions` WRITE;
/*!40000 ALTER TABLE `hmr_department_missions` DISABLE KEYS */;
INSERT INTO `hmr_department_missions` VALUES (1,'13',1,'\"Nhiệm vụ giám đốc\"',NULL,'2023-12-03 12:13:01','2023-12-03 12:13:01'),(2,'13',2,'\"Nhiệm vụ của phó giám đốc\"',NULL,'2023-12-03 12:15:13','2023-12-03 12:15:13'),(3,'13',2,'\"Nhiệm vụ phó giám đốc 2\"',NULL,'2023-12-03 12:18:18','2023-12-03 12:18:18'),(4,'13',2,'\"Nhiệm vụ cho phó giám đốc 3\"',NULL,'2023-12-03 12:41:37','2023-12-03 12:41:37'),(5,'21',3,'\"Giám sát công tác chung của đơn vị\"',NULL,'2023-12-03 12:50:16','2023-12-03 12:50:16'),(6,'21',4,'\"Giám sát lĩnh vực đo đạc\"',NULL,'2023-12-03 12:50:30','2023-12-03 12:50:30'),(7,'21',5,'\"Tham mưu văn bản\"',NULL,'2023-12-03 12:53:13','2023-12-03 12:53:13'),(8,'22',3,'\"Phân nhiệm vụ \"','[\"files/bÃÂ¡o giÃÂ¡ ghÃ¡ÂºÂ¿.xlsx\"]','2023-12-03 14:13:28','2023-12-03 14:13:28');
/*!40000 ALTER TABLE `hmr_department_missions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `hmr_type_departments`
--

DROP TABLE IF EXISTS `hmr_type_departments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hmr_type_departments` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `description` text,
  `createdAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hmr_type_departments`
--

LOCK TABLES `hmr_type_departments` WRITE;
/*!40000 ALTER TABLE `hmr_type_departments` DISABLE KEYS */;
INSERT INTO `hmr_type_departments` VALUES (1,'Phòng/ Ban tham mưu','chuyên môn','2023-11-25 16:08:30','2023-11-25 16:08:30'),(2,'Chuyên môn','chuyên môn','2023-11-25 16:10:39','2023-11-25 16:10:39');
/*!40000 ALTER TABLE `hmr_type_departments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `hrm_departments`
--

DROP TABLE IF EXISTS `hrm_departments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hrm_departments` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `description` text,
  `decideCreated` longtext,
  `createdAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `typeDepartment` int DEFAULT NULL,
  `parentDepartment` int DEFAULT NULL,
  `locationId` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hrm_departments`
--

LOCK TABLES `hrm_departments` WRITE;
/*!40000 ALTER TABLE `hrm_departments` DISABLE KEYS */;
INSERT INTO `hrm_departments` VALUES (1,'Sở Tài nguyên và Môi trường tỉnh Đắk Lắk','Tham mưu UBND','[\"files/files/bao gia _ Cao Dang BK Tay Nguyen.docx\",\"files/files/DANG-KY-THI-DUA 2024   CA NHAN.doc\"]','2023-11-26 12:56:47','2023-11-26 12:56:47',NULL,NULL,'01'),(2,'Văn phòng Sở','Tham mưu Ban giám đốc','[\"files/files/bao gia _ Cao Dang BK Tay Nguyen.docx\",\"files/files/DANG-KY-THI-DUA 2024   CA NHAN.doc\"]','2023-11-26 13:25:16','2023-11-26 13:25:16',1,1,'01'),(3,'Văn phòng đăng ký đất đai','UBND tỉnh Đắk Lắk ban hành Quyết định số 2872/QĐ-UBND, ngày 29/10/2015 về việc thành lập Văn phòng đăng ký đất đai (VPĐKĐĐ) trực thuộc Sở Tài nguyên và Môi trường. Theo đó, VPĐKĐĐ được thành lập trên cơ sở hợp nhất Văn phòng đăng ký quyền sử dụng đất tỉnh thuộc Sở Tài nguyên và Môi trường và 15 Văn phòng đăng ký quyền sử dụng đất thuộc phòng Tài nguyên và Môi trường các huyện, thị xã, thành phố. VPĐKĐĐ là đơn vị sự nghiệp công lập, có tư cách pháp nhân, có con dấu và được mở tài khoản theo quy định của pháp luật. VPĐKĐĐ có trụ sở chính đặt tại 46 Phan Bội Châu, thành phố Buôn Ma Thuột và 15 Chi nhánh đặt tại các huyện, thị xã, thành phố','[\"files/files/bao gia _ Cao Dang BK Tay Nguyen.docx\",\"files/files/DANG-KY-THI-DUA 2024   CA NHAN.doc\"]','2023-11-26 13:26:16','2023-11-26 13:26:16',1,1,'01');
/*!40000 ALTER TABLE `hrm_departments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `hrm_positions`
--

DROP TABLE IF EXISTS `hrm_positions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hrm_positions` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `description` longtext,
  `status` tinyint(1) DEFAULT '1',
  `leader` tinyint(1) DEFAULT '0',
  `createdAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hrm_positions`
--

LOCK TABLES `hrm_positions` WRITE;
/*!40000 ALTER TABLE `hrm_positions` DISABLE KEYS */;
INSERT INTO `hrm_positions` VALUES (1,'Giám Đốc','Thực hiện Thực hiện các nhiệm vụ như ví dụ',1,1,'2023-11-26 15:08:44','2023-11-26 15:13:03'),(2,'Phó Giám Đốc ','Thực hiện Thực hiện các nhiệm vụ 1',1,1,'2023-11-26 15:08:44','2023-11-26 15:13:03'),(3,'Trưởng phòng','Giúp việc ban giám đốc',1,1,'2023-11-26 15:08:44','2023-11-26 15:13:03'),(4,'Phó trưởng phòng','Giúp việc trưởng phòng',1,1,'2023-11-26 15:08:44','2023-11-26 15:13:03'),(5,'Chuyên viên ','Tham mưu văn bản',1,0,'2023-11-26 15:08:44','2023-11-26 15:08:44'),(6,'Cán Sự',NULL,1,0,'2023-11-26 15:08:44','2023-11-26 15:08:44'),(7,'Nhân viên',NULL,1,0,'2023-11-26 15:08:44','2023-11-26 15:08:44');
/*!40000 ALTER TABLE `hrm_positions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `nested_categories`
--

DROP TABLE IF EXISTS `nested_categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `nested_categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `parent_id` int DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `slug` varchar(255) DEFAULT NULL,
  `lft` int NOT NULL,
  `rgt` int NOT NULL,
  `depth` int NOT NULL DEFAULT '0',
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `updatedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `status` tinyint NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=69 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `nested_categories`
--

LOCK TABLES `nested_categories` WRITE;
/*!40000 ALTER TABLE `nested_categories` DISABLE KEYS */;
INSERT INTO `nested_categories` VALUES (1,NULL,'TrangChủ','/',0,119,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(2,1,'Home','/',91,118,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',0),(3,1,'Giới Thiệu','/AboutUs/3',13,90,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(4,2,'Thông tin chỉ đạo điều hành',NULL,110,117,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(5,2,'Văn bản quản lý',NULL,104,109,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(6,2,'Dịch vụ công - TTHC','/nationalpublicservice',100,103,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(7,2,'Hoạt động Đảng - Đoàn thể',NULL,94,99,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(8,2,'Chuyển đổi số','/8',92,93,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(9,3,'Cơ cấu tổ chức',NULL,88,89,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(10,3,'Chức năng - Nhiệm vụ',NULL,14,87,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(12,10,'VP Đăng ký Đất đai','/mandates',85,86,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(13,10,'Ban giám đốc','/leaderdepartments',83,84,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(14,10,'Các Phòng','/test/phong',71,82,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(15,10,'Các đơn vị chi nhánh','/test/vpdkddcn',15,70,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(16,14,'Phòng Hành chính - Tổng hợp','/test/hanhchinh',80,81,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(17,14,'Phòng Kế hoạch - Tài chính','/test/kehoach',78,79,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(18,14,'Phòng Kỹ thuật địa chính','/test/diachinh',76,77,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(19,14,'Phòng Đăng ký và cấp giấy chứng nhận','/test/capgiay',74,75,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(20,14,'Phòng Thông tin - Lưu trữ','/test/dluutru',72,73,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(21,15,'Chi nhánh VPĐKDD Buôn Ma Thuột','/test/vpdkddbmt',68,69,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(22,15,'Chi nhánh VPĐKDD Buôn Hồ','/test/vpdkddbmt',66,67,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(23,15,'Chi nhánh VPĐKDD Cư Kuin','/test/vpdkddbmt',64,65,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(24,15,'Chi nhánh VPĐKDD Cư M\'gar','/test/vpdkddbmt',62,63,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(25,15,'Chi nhánh VPĐKDD Krông Ana','/test/vpdkddbmt',60,61,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(26,15,'Chi nhánh VPĐKDD Krông Pắc','/test/vpdkddbmt',58,59,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(27,15,'Chi nhánh VPĐKDD Krông Bông','/test/vpdkddbmt',56,57,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(28,15,'Chi nhánh VPĐKDD Krông Năng','/test/vpdkddbmt',54,55,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(29,15,'Chi nhánh VPĐKDD Krông Búk','/test/vpdkddbmt',28,53,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(30,15,'Chi nhánh VPĐKDD Ea H\'leo','/test/vpdkddbmt',26,27,0,'2023-11-28 08:50:50','2023-11-22 08:54:53',1),(31,15,'Chi nhánh VPĐKDD Ea Kar','/test/vpdkddbmt',24,25,0,'2023-11-28 08:50:50','2023-11-22 08:54:53',1),(32,15,'Chi nhánh VPĐKDD Ea Súp','/test/vpdkddbmt',22,23,0,'2023-11-28 08:50:50','2023-11-22 08:54:53',1),(33,15,'Chi nhánh VPĐKDD Buôn Đôn','/test/vpdkddbmt',20,21,0,'2023-11-28 08:50:50','2023-11-22 08:54:53',1),(34,15,'Chi nhánh VPĐKDD Lắk','/test/vpdkddbmt',18,19,0,'2023-11-28 08:50:50','2023-11-22 08:54:53',1),(35,15,'Chi nhánh VPĐKDD M’Đrắk','/test/vpdkddbmt',16,17,0,'2023-11-28 08:50:50','2023-11-22 08:54:53',1),(36,5,'Văn bản QPPL','/documentsdirection',107,108,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(37,5,'Văn bản chỉ đạo - điều hành','/documentsdirection',105,106,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(38,6,'Toàn trình','https://dichvucong.daklak.gov.vn/dich-vu-cong/tra-cuu/chi-tiet-thu-tuc?ma-thu-tuc=35418',101,102,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(39,7,'Hoạt động của Đảng uỷ','/39',97,98,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(40,7,'Hoạt động Đoàn thể','/40',95,96,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(41,4,'Văn bản chỉ đạo điều hành',NULL,115,116,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(42,4,'giải quyết khiếu nại tố cáo',NULL,113,114,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(43,4,'văn bản xin lỗi',NULL,111,112,0,'2023-11-30 07:14:07','2023-11-30 07:14:07',1),(45,1,'Điều hành',NULL,7,12,0,'2023-11-22 08:54:53','2023-11-22 08:54:53',1),(51,45,'Văn bản chỉ đạo điều hành',NULL,10,11,0,'2023-11-22 08:54:53','2023-11-22 08:54:53',1),(52,45,'lịch làm việc',NULL,8,9,0,'2023-11-22 08:54:53','2023-11-22 08:54:53',1),(54,1,'Dịch vụ công','/nationalpublicservice',5,6,0,'2023-11-22 08:56:49','2023-11-22 08:54:53',1),(55,1,'Tin tức - sự kiện','/news',3,4,0,'2023-11-22 08:56:49','2023-11-22 08:54:53',1),(56,1,'Liên hệ','/Contact',1,2,0,'2023-11-22 08:56:49','2023-11-22 08:54:53',1);
/*!40000 ALTER TABLE `nested_categories` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2024-01-31 19:52:55
