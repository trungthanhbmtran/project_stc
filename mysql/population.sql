-- MySQL dump 10.13  Distrib 8.0.34, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: population_administrative_units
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
-- Table structure for table `cities`
--
CREATE DATABASE IF NOT EXISTS population_administrative_units;
USE population_administrative_units;

DROP TABLE IF EXISTS `cities`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cities` (
  `id` int NOT NULL,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci DEFAULT NULL,
  `country` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci DEFAULT NULL,
  `population` bigint DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_vietnamese_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cities`
--

LOCK TABLES `cities` WRITE;
/*!40000 ALTER TABLE `cities` DISABLE KEYS */;
INSERT INTO `cities` VALUES (1,'Hanoi','Vietnam',8000000),(2,'Ho Chi Minh City','Vietnam',9000000),(3,'Da Nang','Vietnam',1500000),(4,'Haiphong','Vietnam',2000000),(5,'Can Tho','Vietnam',1200000),(6,'Bien Hoa','Vietnam',1000000),(7,'Hue','Vietnam',500000),(8,'Nha Trang','Vietnam',700000),(9,'Vung Tau','Vietnam',600000),(10,'Qui Nhon','Vietnam',800000);
/*!40000 ALTER TABLE `cities` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `demographics`
--

DROP TABLE IF EXISTS `demographics`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `demographics` (
  `id` int NOT NULL,
  `city_id` int DEFAULT NULL,
  `age_0_14` int DEFAULT NULL,
  `age_15_64` int DEFAULT NULL,
  `age_65_above` int DEFAULT NULL,
  `male` int DEFAULT NULL,
  `female` int DEFAULT NULL,
  `ethnicity_asian` int DEFAULT NULL,
  `ethnicity_black` int DEFAULT NULL,
  `ethnicity_hispanic` int DEFAULT NULL,
  `ethnicity_white` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `city_id` (`city_id`),
  CONSTRAINT `demographics_ibfk_1` FOREIGN KEY (`city_id`) REFERENCES `cities` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_vietnamese_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `demographics`
--

LOCK TABLES `demographics` WRITE;
/*!40000 ALTER TABLE `demographics` DISABLE KEYS */;
INSERT INTO `demographics` VALUES (1,1,20,60,20,49,51,90,1,1,8),(2,2,25,60,15,50,50,92,1,1,6),(3,3,20,65,15,48,52,94,0,0,6),(4,4,22,62,16,49,51,89,2,2,7),(5,5,23,63,14,48,52,93,1,1,5),(6,6,21,64,15,50,50,91,1,1,7),(7,7,18,65,17,48,52,90,1,1,8),(8,8,24,61,15,49,51,92,1,1,6),(9,9,19,66,15,48,52,89,2,2,7),(10,10,22,63,15,50,50,90,1,1,8);
/*!40000 ALTER TABLE `demographics` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `information_people`
--

DROP TABLE IF EXISTS `information_people`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `information_people` (
  `id` int NOT NULL AUTO_INCREMENT,
  `first_name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
  `last_name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
  `identitycard` int NOT NULL,
  `email` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci DEFAULT NULL,
  `phone` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci DEFAULT NULL,
  `birthdate` date DEFAULT NULL,
  `provincecode` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci DEFAULT NULL,
  `districtcode` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci DEFAULT NULL,
  `wardcode` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci DEFAULT NULL,
  `streetcode` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci DEFAULT NULL,
  `hometown` varchar(45) COLLATE utf8mb4_vietnamese_ci DEFAULT NULL,
  `address` varchar(255) COLLATE utf8mb4_vietnamese_ci DEFAULT NULL,
  `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_vietnamese_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `information_people`
--

LOCK TABLES `information_people` WRITE;
/*!40000 ALTER TABLE `information_people` DISABLE KEYS */;
INSERT INTO `information_people` VALUES (1,'Nguyễn Văn','A',0,'nguyenvana@example.com','555-1234','1990-01-01','123 Main St',NULL,NULL,NULL,NULL,NULL,'2023-03-30 14:58:39','2023-12-03 16:12:50'),(2,'Trần Thị','B',0,'tranthib@example.com','555-5678','1995-02-01','456 Elm St',NULL,NULL,NULL,NULL,NULL,'2023-03-30 14:58:39','2023-12-03 16:12:50'),(3,'Lê Đức','C',0,'leducc@example.com','555-9876','1985-03-01','789 Oak St',NULL,NULL,NULL,NULL,NULL,'2023-03-30 14:58:39','2023-12-03 16:12:50'),(4,'Phạm Minh','D',0,'phamminhd@example.com','555-2468','1992-04-01','234 Pine St',NULL,NULL,NULL,NULL,NULL,'2023-03-30 14:58:39','2023-12-03 16:12:50'),(5,'Vũ Thị','E',0,'vuthie@example.com','555-1357','1999-05-01','567 Maple St',NULL,NULL,NULL,NULL,NULL,'2023-03-30 14:58:39','2023-12-03 16:12:50'),(6,'Hoàng Văn','F',0,'hoangvanf@example.com','555-3698','1994-06-01','890 Cedar St',NULL,NULL,NULL,NULL,NULL,'2023-03-30 14:58:39','2023-12-03 16:12:50'),(7,'Đỗ Thị','G',0,'dothig@example.com','555-7890','1991-07-01','1234 Walnut St',NULL,NULL,NULL,NULL,NULL,'2023-03-30 14:58:39','2023-12-03 16:12:50'),(8,'Ngô Minh','H',0,'ngominhh@example.com','555-2468','1998-08-01','5678 Birch St',NULL,NULL,NULL,NULL,NULL,'2023-03-30 14:58:39','2023-12-03 16:12:50'),(9,'Bùi Thị','I',0,'buithii@example.com','555-4680','1997-09-01','9010 Spruce St',NULL,NULL,NULL,NULL,NULL,'2023-03-30 14:58:39','2023-12-03 16:12:50'),(10,'Tran','Thanh',2147483647,'dangvank@example.com','911140055','1996-10-01','345 Pine St',NULL,NULL,NULL,NULL,NULL,'2023-03-30 14:58:39','2023-12-03 16:12:50'),(12,'Mai Văn ','Phúc',21321,'dangvank@example.com','911140055','1996-10-01','345 Pine St',NULL,NULL,NULL,NULL,NULL,'2023-11-26 15:21:19','2023-12-03 16:12:50'),(13,'Trần Minh',' Lợi',43,'dangvank@example.com','911140055','1996-10-01','345 Pine St',NULL,NULL,NULL,NULL,NULL,'2023-11-26 15:21:19','2023-12-03 16:12:50'),(14,'Hoàng Xuân',' Phương',543,'dangvank@example.com','911140055','1996-10-01','345 Pine St',NULL,NULL,NULL,NULL,NULL,'2023-11-26 15:21:19','2023-12-03 16:12:50'),(15,'Phan Khắc',' Hùng',543,'dangvank@example.com','911140055','1996-10-01','345 Pine St',NULL,NULL,NULL,NULL,NULL,'2023-11-26 15:21:19','2023-12-03 16:12:50');
/*!40000 ALTER TABLE `information_people` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `information_person_family`
--

DROP TABLE IF EXISTS `information_person_family`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `information_person_family` (
  `id` int NOT NULL AUTO_INCREMENT,
  `person_id` int NOT NULL,
  `family_member_id` int NOT NULL,
  `relationship_type` enum('parent','child','sibling','spouse','grandparent','grandchild','cousin') CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `person_id` (`person_id`),
  KEY `family_member_id` (`family_member_id`),
  CONSTRAINT `information_person_family_ibfk_1` FOREIGN KEY (`person_id`) REFERENCES `information_people` (`id`),
  CONSTRAINT `information_person_family_ibfk_2` FOREIGN KEY (`family_member_id`) REFERENCES `information_people` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_vietnamese_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `information_person_family`
--

LOCK TABLES `information_person_family` WRITE;
/*!40000 ALTER TABLE `information_person_family` DISABLE KEYS */;
INSERT INTO `information_person_family` VALUES (1,1,2,'spouse'),(2,3,4,'parent'),(3,5,6,'sibling'),(4,7,8,'child'),(5,9,10,'sibling'),(6,1,8,'child');
/*!40000 ALTER TABLE `information_person_family` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `salary_base`
--

DROP TABLE IF EXISTS `salary_base`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `salary_base` (
  `id` int NOT NULL AUTO_INCREMENT,
  `document` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
  `base_salary` decimal(10,2) NOT NULL,
  `effective_date` date NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_vietnamese_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `salary_base`
--

LOCK TABLES `salary_base` WRITE;
/*!40000 ALTER TABLE `salary_base` DISABLE KEYS */;
INSERT INTO `salary_base` VALUES (1,'Nghị quyết số 122/2020/QH14 \r\n',1490000.00,'2020-07-01');
/*!40000 ALTER TABLE `salary_base` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `salary_engineer_rank`
--

DROP TABLE IF EXISTS `salary_engineer_rank`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `salary_engineer_rank` (
  `id` int NOT NULL AUTO_INCREMENT,
  `rank_name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
  `salary_factor` decimal(10,2) NOT NULL,
  `allowance_factor` decimal(10,2) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_vietnamese_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `salary_engineer_rank`
--

LOCK TABLES `salary_engineer_rank` WRITE;
/*!40000 ALTER TABLE `salary_engineer_rank` DISABLE KEYS */;
INSERT INTO `salary_engineer_rank` VALUES (1,'Cấp bậc kỹ sư 1',2.34,NULL),(2,'Cấp bậc kỹ sư 2',2.65,NULL),(3,'Cấp bậc kỹ sư 3',2.96,NULL),(4,'Cấp bậc kỹ sư 4',3.27,NULL),(5,'Cấp bậc kỹ sư 5',3.58,NULL),(6,'Cấp bậc kỹ sư 6',3.89,NULL),(7,'Cấp bậc kỹ sư 7',4.20,NULL),(8,'Cấp bậc kỹ sư 8',4.51,NULL);
/*!40000 ALTER TABLE `salary_engineer_rank` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `salary_insurance`
--

DROP TABLE IF EXISTS `salary_insurance`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `salary_insurance` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
  `rate` decimal(10,2) DEFAULT NULL,
  `effective_date` date NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_vietnamese_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `salary_insurance`
--

LOCK TABLES `salary_insurance` WRITE;
/*!40000 ALTER TABLE `salary_insurance` DISABLE KEYS */;
INSERT INTO `salary_insurance` VALUES (1,'Bảo hiểm xã hội',17.50,'0000-00-00'),(2,'Bảo hiểm y tế',3.00,'0000-00-00'),(3,'Bảo hiểm thất nghiệp',1.00,'0000-00-00'),(4,'Kinh phí công đoàn',2.00,'0000-00-00');
/*!40000 ALTER TABLE `salary_insurance` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `salary_region`
--

DROP TABLE IF EXISTS `salary_region`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `salary_region` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_vietnamese_ci NOT NULL,
  `adjustment_factor` decimal(3,1) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name_unique` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_vietnamese_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `salary_region`
--

LOCK TABLES `salary_region` WRITE;
/*!40000 ALTER TABLE `salary_region` DISABLE KEYS */;
INSERT INTO `salary_region` VALUES (1,'I',1.2),(2,'II',0.9),(3,'III',0.7),(4,'IV',0.5);
/*!40000 ALTER TABLE `salary_region` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2024-01-28 20:59:29
