-- AlterTable
ALTER TABLE `tickets` ADD COLUMN `status` ENUM('Closed', 'Finished', 'Open') NOT NULL DEFAULT 'Open';
