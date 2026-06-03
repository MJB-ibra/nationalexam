-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jun 03, 2026 at 11:09 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `hrms`
--

-- --------------------------------------------------------

--
-- Table structure for table `depart`
--

CREATE TABLE `depart` (
  `DepartID` int(11) NOT NULL,
  `DepartName` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `depart`
--

INSERT INTO `depart` (`DepartID`, `DepartName`) VALUES
(1, 'DEGi');

-- --------------------------------------------------------

--
-- Table structure for table `employee`
--

CREATE TABLE `employee` (
  `EmpID` int(11) NOT NULL,
  `EmpFirstName` varchar(100) DEFAULT NULL,
  `EmpLastName` varchar(100) DEFAULT NULL,
  `EmpDateOfBirth` date DEFAULT NULL,
  `EmpGender` varchar(20) DEFAULT NULL,
  `EmpAddress` varchar(255) DEFAULT NULL,
  `EmpTelephone` varchar(20) DEFAULT NULL,
  `EmpEmail` varchar(100) DEFAULT NULL,
  `EmpHireDate` date DEFAULT NULL,
  `EmpStatus` enum('On Leave','Left','Blacklisted','Deceased','On Mission') DEFAULT NULL,
  `DepartID` int(11) DEFAULT NULL,
  `PosID` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `employee`
--

INSERT INTO `employee` (`EmpID`, `EmpFirstName`, `EmpLastName`, `EmpDateOfBirth`, `EmpGender`, `EmpAddress`, `EmpTelephone`, `EmpEmail`, `EmpHireDate`, `EmpStatus`, `DepartID`, `PosID`) VALUES
(2, 'manishimwe', 'jeanbatispte', '0000-00-00', 'Male', 'Kayonza/Ruhengeri', '0798778490', 'manishimwejeanbatispte3205@gmail.com', '0000-00-00', '', 1, 3);

-- --------------------------------------------------------

--
-- Table structure for table `positions`
--

CREATE TABLE `positions` (
  `PosID` int(11) NOT NULL,
  `PosName` varchar(100) NOT NULL,
  `RequiredQualification` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `positions`
--

INSERT INTO `positions` (`PosID`, `PosName`, `RequiredQualification`) VALUES
(1, 'Manager', 'Undergaruduate'),
(2, 'IT', 'Under'),
(3, 'CEO', 'Undergaruduate'),
(4, 'Cooker', 'Undergaruduate');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `UserID` int(11) NOT NULL,
  `UserName` varchar(100) DEFAULT NULL,
  `Password` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`UserID`, `UserName`, `Password`) VALUES
(1, 'MJB-ibra', '$2b$10$irQC9lsRnzMIPRv9tr3ysOlCf/Znj4ENCIpSj8KUJF9Jvh92wQbUy');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `depart`
--
ALTER TABLE `depart`
  ADD PRIMARY KEY (`DepartID`);

--
-- Indexes for table `employee`
--
ALTER TABLE `employee`
  ADD PRIMARY KEY (`EmpID`),
  ADD KEY `DepartID` (`DepartID`),
  ADD KEY `PosID` (`PosID`);

--
-- Indexes for table `positions`
--
ALTER TABLE `positions`
  ADD PRIMARY KEY (`PosID`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`UserID`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `depart`
--
ALTER TABLE `depart`
  MODIFY `DepartID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `employee`
--
ALTER TABLE `employee`
  MODIFY `EmpID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `positions`
--
ALTER TABLE `positions`
  MODIFY `PosID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `UserID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `employee`
--
ALTER TABLE `employee`
  ADD CONSTRAINT `employee_ibfk_1` FOREIGN KEY (`DepartID`) REFERENCES `depart` (`DepartID`),
  ADD CONSTRAINT `employee_ibfk_2` FOREIGN KEY (`PosID`) REFERENCES `positions` (`PosID`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
