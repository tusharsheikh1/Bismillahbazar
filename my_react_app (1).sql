-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Feb 27, 2026 at 03:43 PM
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
-- Database: `my_react_app`
--

-- --------------------------------------------------------

--
-- Table structure for table `authors`
--

CREATE TABLE `authors` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `authors`
--

INSERT INTO `authors` (`id`, `name`, `description`, `image`, `created_at`, `updated_at`) VALUES
(1, 'শফিকুর রহমান মুবারকপুরি', 'g books price in Bangladesh', NULL, '2026-02-20 09:51:47', '2026-02-20 12:52:12');

-- --------------------------------------------------------

--
-- Table structure for table `author_product`
--

CREATE TABLE `author_product` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `product_id` bigint(20) UNSIGNED NOT NULL,
  `author_id` bigint(20) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `author_product`
--

INSERT INTO `author_product` (`id`, `product_id`, `author_id`) VALUES
(1, 2, 1);

-- --------------------------------------------------------

--
-- Table structure for table `brands`
--

CREATE TABLE `brands` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `cache`
--

INSERT INTO `cache` (`key`, `value`, `expiration`) VALUES
('naabamart-cache-app_settings', 'a:38:{s:9:\"site_name\";s:17:\"BismillahBazar.bd\";s:10:\"site_email\";s:23:\"tushar.mktjnu@gmail.com\";s:10:\"site_phone\";s:11:\"01774405368\";s:12:\"site_address\";s:23:\"tushar.mktjnu@gmail.com\";s:14:\"seo_meta_title\";s:3:\"fff\";s:20:\"seo_meta_description\";s:3:\"fff\";s:17:\"seo_meta_keywords\";s:4:\"ffff\";s:11:\"mail_mailer\";s:4:\"smtp\";s:9:\"mail_host\";N;s:9:\"mail_port\";N;s:13:\"mail_username\";N;s:13:\"mail_password\";N;s:15:\"mail_encryption\";s:3:\"tls\";s:17:\"mail_from_address\";N;s:14:\"mail_from_name\";N;s:15:\"social_facebook\";s:25:\"https://www.facebook.com/\";s:14:\"social_twitter\";N;s:16:\"social_instagram\";N;s:15:\"social_linkedin\";N;s:9:\"site_logo\";s:54:\"settings/tz3rcemrqxPYqEngI581hZveAdIGjyHEZd3C9WGc.webp\";s:12:\"site_favicon\";s:53:\"settings/6qBQFUHSHATBJ2CL8fCUuY0aezVLJdizPo2vifGB.jpg\";s:15:\"script_gtm_head\";N;s:15:\"script_gtm_body\";N;s:23:\"script_google_analytics\";N;s:17:\"script_meta_pixel\";s:678:\"<!-- Meta Pixel Code -->\r\n<script>\r\n!function(f,b,e,v,n,t,s)\r\n{if(f.fbq)return;n=f.fbq=function(){n.callMethod?\r\nn.callMethod.apply(n,arguments):n.queue.push(arguments)};\r\nif(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version=\'2.0\';\r\nn.queue=[];t=b.createElement(e);t.async=!0;\r\nt.src=v;s=b.getElementsByTagName(e)[0];\r\ns.parentNode.insertBefore(t,s)}(window, document,\'script\',\r\n\'https://connect.facebook.net/en_US/fbevents.js\');\r\nfbq(\'init\', \'414153544734822\');\r\nfbq(\'track\', \'PageView\');\r\n</script>\r\n<noscript><img height=\"1\" width=\"1\" style=\"display:none\"\r\nsrc=\"https://www.facebook.com/tr?id=414153544734822&ev=PageView&noscript=1\"\r\n/></noscript>\r\n<!-- End Meta Pixel Code -->\";s:19:\"script_tiktok_pixel\";N;s:18:\"script_custom_head\";N;s:18:\"script_custom_body\";N;s:17:\"floating_whatsapp\";s:11:\"01774405368\";s:18:\"floating_messenger\";N;s:14:\"floating_phone\";s:11:\"01774405368\";s:15:\"top_banner_text\";N;s:20:\"top_banner_link_text\";N;s:18:\"search_placeholder\";N;s:16:\"newsletter_title\";s:44:\"আমদের সাথে থাকুন\";s:19:\"newsletter_subtitle\";N;s:16:\"site_description\";s:107:\"100% authentic dates, premium ghee, raw honey, and wholesome groceries sourced directly for your family....\";s:14:\"copyright_text\";N;}', 2087561530);

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `parent_id` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `is_featured` tinyint(1) NOT NULL DEFAULT 0,
  `featured_order` int(11) NOT NULL DEFAULT 0,
  `show_products_on_home` tinyint(1) NOT NULL DEFAULT 0,
  `home_order` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `name`, `image`, `description`, `parent_id`, `created_at`, `updated_at`, `is_featured`, `featured_order`, `show_products_on_home`, `home_order`) VALUES
(2, 'Books', 'categories/A2JG3zB9bYbiBrXiJ7vxRXegEq0CiBZx44ixYtQH.jpg', 'Physical and digital books.', NULL, '2026-02-20 04:25:35', '2026-02-23 07:34:38', 1, 8, 0, 3),
(6, 'f', 'categories/9MljePwEC7wTA7U4xs9kanNsLeNyAygIQFjKbQ99.jpg', 'f Price In Bangladesh', NULL, '2026-02-21 01:20:58', '2026-02-21 04:08:06', 1, 6, 0, 1),
(7, 'Demo', 'categories/FIZxruJ9wPnYgcjgVzae2SouAOmAroDcyLvEySow.jpg', 'Demo  Price In Bangladesh', NULL, '2026-02-21 01:21:13', '2026-02-21 04:08:07', 1, 5, 0, 2),
(8, 'Demo', 'categories/svNc0pJXq3vh192SWPF39cVZnydrOjkUPI52hsEI.jpg', 'Demo  Price In Bangladesh', NULL, '2026-02-21 01:21:19', '2026-02-21 01:35:03', 1, 4, 0, 0),
(9, 'Demo', 'categories/vcAfXS0ZI05P1xcwXStkxtjgIDkgHSpWp2GIMrY7.jpg', 'Demo  Price In Bangladesh', NULL, '2026-02-21 01:21:24', '2026-02-21 01:34:06', 1, 4, 0, 0),
(10, 'Demo', 'categories/vURLEVUKj45WAFdVaHaBDFgO0Y0yZWiXuvcon9sj.jpg', 'Demo  Price In Bangladesh', NULL, '2026-02-21 01:21:29', '2026-02-21 01:33:52', 1, 3, 0, 0),
(11, 'Demo', 'categories/MWthCC1z2lMJDsCqM4O35NBubvg8HuDg2SkKDHLb.jpg', 'Demo  Price In Bangladesh', NULL, '2026-02-21 01:21:34', '2026-02-21 01:33:30', 1, 2, 0, 0),
(12, 'Oil and ghee', 'categories/9uNoP1JHYvyYAaJ3TkNNKiMvKURdccZN5ZcP7pCS.jpg', 'Oil and ghee Price In Bangladesh', NULL, '2026-02-21 01:28:36', '2026-02-23 07:34:48', 0, 1, 1, 0),
(13, 'হ্যালো ওয়ার্ড', NULL, 'ff Price In Bangladesh', NULL, '2026-02-21 10:03:24', '2026-02-24 04:58:26', 1, 1, 0, 0);

-- --------------------------------------------------------

--
-- Table structure for table `category_product`
--

CREATE TABLE `category_product` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `product_id` bigint(20) UNSIGNED NOT NULL,
  `category_id` bigint(20) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `category_product`
--

INSERT INTO `category_product` (`id`, `product_id`, `category_id`) VALUES
(13, 7, 6),
(14, 2, 7),
(15, 1, 6);

-- --------------------------------------------------------

--
-- Table structure for table `colors`
--

CREATE TABLE `colors` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `code` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `colors`
--

INSERT INTO `colors` (`id`, `name`, `code`, `created_at`, `updated_at`) VALUES
(1, 'দ', '#ff0000', '2026-02-20 07:30:31', '2026-02-20 07:30:31'),
(2, 'ggg', '#00ff2f', '2026-02-20 08:19:31', '2026-02-20 08:19:31');

-- --------------------------------------------------------

--
-- Table structure for table `courier_histories`
--

CREATE TABLE `courier_histories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `phone` varchar(255) NOT NULL,
  `history_data` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`history_data`)),
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `courier_histories`
--

INSERT INTO `courier_histories` (`id`, `phone`, `history_data`, `created_at`, `updated_at`) VALUES
(1, '01656743212', '{\"status\":\"success\",\"courierData\":{\"pathao\":{\"name\":\"Pathao\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/pathao-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"steadfast\":{\"name\":\"SteadFast\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/steadfast-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"parceldex\":{\"name\":\"ParcelDex\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/parceldex-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"redx\":{\"name\":\"Redx\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/redx-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"paperfly\":{\"name\":\"PaperFly\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/paperfly-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"summary\":{\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0}},\"reports\":[]}', '2026-02-20 05:14:48', '2026-02-20 05:14:48'),
(2, '01774405367', '{\"status\":\"success\",\"courierData\":{\"pathao\":{\"name\":\"Pathao\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/pathao-logo.png\",\"total_parcel\":6,\"success_parcel\":6,\"cancelled_parcel\":0,\"success_ratio\":100},\"steadfast\":{\"name\":\"SteadFast\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/steadfast-logo.png\",\"total_parcel\":12,\"success_parcel\":11,\"cancelled_parcel\":1,\"success_ratio\":91.67},\"parceldex\":{\"name\":\"ParcelDex\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/parceldex-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"redx\":{\"name\":\"Redx\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/redx-logo.png\",\"total_parcel\":8,\"success_parcel\":6,\"cancelled_parcel\":2,\"success_ratio\":75},\"paperfly\":{\"name\":\"PaperFly\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/paperfly-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"summary\":{\"total_parcel\":26,\"success_parcel\":23,\"cancelled_parcel\":3,\"success_ratio\":88.46}},\"reports\":[]}', '2026-02-20 05:15:32', '2026-02-20 05:15:32'),
(3, '01767564563', '{\"status\":\"success\",\"courierData\":{\"pathao\":{\"name\":\"Pathao\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/pathao-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"steadfast\":{\"name\":\"SteadFast\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/steadfast-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"parceldex\":{\"name\":\"ParcelDex\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/parceldex-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"redx\":{\"name\":\"Redx\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/redx-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"paperfly\":{\"name\":\"PaperFly\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/paperfly-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"summary\":{\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0}},\"reports\":[]}', '2026-02-20 07:47:47', '2026-02-20 07:47:47'),
(4, '01765645345', '{\"status\":\"success\",\"courierData\":{\"pathao\":{\"name\":\"Pathao\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/pathao-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"steadfast\":{\"name\":\"SteadFast\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/steadfast-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"parceldex\":{\"name\":\"ParcelDex\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/parceldex-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"redx\":{\"name\":\"Redx\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/redx-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"paperfly\":{\"name\":\"PaperFly\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/paperfly-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"summary\":{\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0}},\"reports\":[]}', '2026-02-20 08:27:01', '2026-02-20 08:27:01'),
(5, '01765645312', '{\"status\":\"success\",\"courierData\":{\"pathao\":{\"name\":\"Pathao\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/pathao-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"steadfast\":{\"name\":\"SteadFast\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/steadfast-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"parceldex\":{\"name\":\"ParcelDex\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/parceldex-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"redx\":{\"name\":\"Redx\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/redx-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"paperfly\":{\"name\":\"PaperFly\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/paperfly-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"summary\":{\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0}},\"reports\":[]}', '2026-02-20 08:39:08', '2026-02-20 08:39:08');

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2026_02_18_175344_add_role_to_users_table', 1),
(5, '2026_02_18_192759_create_categories_table', 1),
(6, '2026_02_18_195333_add_details_to_categories_table', 1),
(7, '2026_02_18_200647_create_colors_table', 1),
(8, '2026_02_18_200657_create_sizes_table', 1),
(9, '2026_02_18_201901_create_authors_table', 1),
(10, '2026_02_18_201904_create_publications_table', 1),
(11, '2026_02_18_202827_create_brands_table', 1),
(12, '2026_02_18_211537_create_products_table', 1),
(13, '2026_02_18_215619_update_products_for_multiselect', 1),
(14, '2026_02_19_164954_create_orders_table', 1),
(15, '2026_02_19_164958_create_order_items_table', 1),
(16, '2026_02_19_182901_add_steadfast_columns_to_orders_table', 1),
(17, '2026_02_19_184721_add_courier_status_to_orders_table', 1),
(18, '2026_02_19_213345_add_customer_details_to_orders_table', 1),
(19, '2026_02_20_103701_create_courier_histories_table', 2),
(20, '2026_02_20_173653_add_courier_history_to_orders_table', 3),
(21, '2026_02_20_201102_add_tracking_fields_to_orders_table', 4),
(22, '2026_02_20_212659_create_shipping_methods_table', 5),
(23, '2026_02_20_232830_create_sliders_table', 6),
(24, '2026_02_21_065723_add_featured_columns_to_categories_table', 7),
(25, '2026_02_21_095710_add_home_order_to_categories_table', 8),
(26, '2026_02_21_175224_create_settings_table', 9),
(27, '2026_02_22_065404_add_role_to_users_table', 10),
(28, '2026_02_27_094203_add_admin_notes_and_edit_history_to_orders_table', 11),
(29, '2026_02_27_140849_add_order_source_to_orders_table', 12);

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `order_number` varchar(255) NOT NULL,
  `customer_name` varchar(255) DEFAULT NULL,
  `customer_phone` varchar(255) DEFAULT NULL,
  `shipping_area` varchar(255) DEFAULT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `payment_method` varchar(255) NOT NULL DEFAULT 'cod',
  `payment_status` varchar(255) NOT NULL DEFAULT 'pending',
  `order_status` varchar(255) NOT NULL DEFAULT 'pending',
  `consignment_id` varchar(255) DEFAULT NULL,
  `tracking_code` varchar(255) DEFAULT NULL,
  `courier_status` varchar(255) DEFAULT NULL,
  `courier_history` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`courier_history`)),
  `courier_history_fetched_at` timestamp NULL DEFAULT NULL,
  `edit_history` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`edit_history`)),
  `shipping_address` text NOT NULL,
  `notes` text DEFAULT NULL,
  `order_source` varchar(255) DEFAULT 'Website',
  `admin_notes` text DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `device_fingerprint` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `user_id`, `order_number`, `customer_name`, `customer_phone`, `shipping_area`, `total_amount`, `payment_method`, `payment_status`, `order_status`, `consignment_id`, `tracking_code`, `courier_status`, `courier_history`, `courier_history_fetched_at`, `edit_history`, `shipping_address`, `notes`, `order_source`, `admin_notes`, `ip_address`, `user_agent`, `device_fingerprint`, `created_at`, `updated_at`) VALUES
(90, 1, 'ORD-2026-000005', 'Tushar Sheikh', '01774405367', 'ঢাকা সিটির বাহিরে', 2848.00, 'cod', 'paid', 'shipped', '223704977', 'SFR260227ST99FD984BD', 'in_review', '{\"status\":\"success\",\"courierData\":{\"pathao\":{\"name\":\"Pathao\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/pathao-logo.png\",\"total_parcel\":6,\"success_parcel\":6,\"cancelled_parcel\":0,\"success_ratio\":100},\"steadfast\":{\"name\":\"SteadFast\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/steadfast-logo.png\",\"total_parcel\":13,\"success_parcel\":12,\"cancelled_parcel\":1,\"success_ratio\":92.31},\"parceldex\":{\"name\":\"ParcelDex\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/parceldex-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"redx\":{\"name\":\"Redx\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/redx-logo.png\",\"total_parcel\":8,\"success_parcel\":6,\"cancelled_parcel\":2,\"success_ratio\":75},\"paperfly\":{\"name\":\"PaperFly\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/paperfly-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"summary\":{\"total_parcel\":27,\"success_parcel\":24,\"cancelled_parcel\":3,\"success_ratio\":88.89}},\"reports\":[]}', '2026-02-27 04:21:50', '[{\"action\":\"Updated order details & items\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27 09:46:33\"},{\"action\":\"Updated order details & items\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27 09:48:35\"},{\"action\":\"Updated order details & items\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27 09:51:25\"},{\"action\":\"Updated order details & items\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27 09:55:35\"},{\"action\":\"Updated order details & items\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27 09:55:43\"},{\"action\":\"Updated order details & items\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27 09:59:09\"},{\"action\":\"Updated order details & items\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27T10:11:55.677844Z\"},{\"action\":\"Updated order details & items\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27T10:21:42.911214Z\"},{\"action\":\"Changed status to: Order(pending), Payment(paid)\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27T11:28:54.002960Z\"},{\"action\":\"Dispatched to Steadfast Courier\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27T11:29:05.919179Z\"}]', 'Full address updated', 'Shipping Charge: ৳1000', 'Website', '[{\"note\":\"ffff\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27 09:55:35\"},{\"note\":\"gggg\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27 09:55:43\"},{\"note\":\"ggggg\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27 09:59:09\"},{\"note\":\"ttttttttt\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27T10:11:55.678013Z\"}]', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36', 'TW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzE0NS4wLjAuMCBTYWZhcmkvNTM3LjM2LWVuLVVTLTE3NDZ4OTgyLTMyLUFzaWEvRGhha2E=', '2026-02-27 03:00:16', '2026-02-27 05:29:05'),
(91, NULL, 'ORD-2026-000006', 'gggggggg', '01316009181', 'ঢাকা সিটির বাহিরে', 450.00, 'cod', 'pending', 'shipped', '223610412', 'SFR260227ST7258F3ABD', 'in_review', '{\"status\":\"success\",\"courierData\":{\"pathao\":{\"name\":\"Pathao\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/pathao-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"steadfast\":{\"name\":\"SteadFast\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/steadfast-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"parceldex\":{\"name\":\"ParcelDex\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/parceldex-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"redx\":{\"name\":\"Redx\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/redx-logo.png\",\"total_parcel\":7,\"success_parcel\":6,\"cancelled_parcel\":1,\"success_ratio\":85.71},\"paperfly\":{\"name\":\"PaperFly\",\"logo\":\"https:\\/\\/bdcourier.com\\/c-logo\\/paperfly-logo.png\",\"total_parcel\":0,\"success_parcel\":0,\"cancelled_parcel\":0,\"success_ratio\":0},\"summary\":{\"total_parcel\":7,\"success_parcel\":6,\"cancelled_parcel\":1,\"success_ratio\":85.71}},\"reports\":[]}', '2026-02-27 03:13:46', '[{\"action\":\"Updated order details & items\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27 10:00:41\"}]', 'fffffffffff', 'Shipping Charge: ৳99', 'Website', '[{\"note\":\"Good job\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27 10:00:41\"}]', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36 Edg/145.0.0.0', 'TW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzE0NS4wLjAuMCBTYWZhcmkvNTM3LjM2IEVkZy8xNDUuMC4wLjAtZW4tVVMtMTc0Nng5ODItMzItQXNpYS9EaGFrYQ==', '2026-02-27 03:02:45', '2026-02-27 04:00:41'),
(92, 1, 'ORD-2026-000007', 'Tushar Sheikh', '01774405367', 'ঢাকা সিটির ভিতর', 1429.00, 'cod', 'paid', 'delivered', NULL, NULL, NULL, '\"{\\\"status\\\":\\\"success\\\",\\\"courierData\\\":{\\\"pathao\\\":{\\\"name\\\":\\\"Pathao\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/pathao-logo.png\\\",\\\"total_parcel\\\":6,\\\"success_parcel\\\":6,\\\"cancelled_parcel\\\":0,\\\"success_ratio\\\":100},\\\"steadfast\\\":{\\\"name\\\":\\\"SteadFast\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/steadfast-logo.png\\\",\\\"total_parcel\\\":13,\\\"success_parcel\\\":12,\\\"cancelled_parcel\\\":1,\\\"success_ratio\\\":92.31},\\\"parceldex\\\":{\\\"name\\\":\\\"ParcelDex\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/parceldex-logo.png\\\",\\\"total_parcel\\\":0,\\\"success_parcel\\\":0,\\\"cancelled_parcel\\\":0,\\\"success_ratio\\\":0},\\\"redx\\\":{\\\"name\\\":\\\"Redx\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/redx-logo.png\\\",\\\"total_parcel\\\":8,\\\"success_parcel\\\":6,\\\"cancelled_parcel\\\":2,\\\"success_ratio\\\":75},\\\"paperfly\\\":{\\\"name\\\":\\\"PaperFly\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/paperfly-logo.png\\\",\\\"total_parcel\\\":0,\\\"success_parcel\\\":0,\\\"cancelled_parcel\\\":0,\\\"success_ratio\\\":0},\\\"summary\\\":{\\\"total_parcel\\\":27,\\\"success_parcel\\\":24,\\\"cancelled_parcel\\\":3,\\\"success_ratio\\\":88.89}},\\\"reports\\\":[]}\"', '2026-02-27 04:32:18', '[{\"action\":\"Changed status to: Order(pending), Payment(failed)\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27T10:34:59.014769Z\"},{\"action\":\"Changed status to: Order(pending), Payment(paid)\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27T10:35:03.269831Z\"},{\"action\":\"Changed status to: Order(delivered), Payment(paid)\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27T10:35:06.339554Z\"}]', 'fffffff', 'Shipping Charge: ৳79', 'Website', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36', 'TW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzE0NS4wLjAuMCBTYWZhcmkvNTM3LjM2LWVuLVVTLTE3NDZ4OTgyLTMyLUFzaWEvRGhha2E=', '2026-02-27 04:32:05', '2026-02-27 04:35:06'),
(93, 1, 'ORD-2026-000008', 'Tushar Sheikh', '01774405367', 'ঢাকা সিটির বাহিরে', 450.00, 'cod', 'paid', 'shipped', '223684636', 'SFR260227ST1FFFB4EBD', 'in_review', '\"{\\\"status\\\":\\\"success\\\",\\\"courierData\\\":{\\\"pathao\\\":{\\\"name\\\":\\\"Pathao\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/pathao-logo.png\\\",\\\"total_parcel\\\":6,\\\"success_parcel\\\":6,\\\"cancelled_parcel\\\":0,\\\"success_ratio\\\":100},\\\"steadfast\\\":{\\\"name\\\":\\\"SteadFast\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/steadfast-logo.png\\\",\\\"total_parcel\\\":13,\\\"success_parcel\\\":12,\\\"cancelled_parcel\\\":1,\\\"success_ratio\\\":92.31},\\\"parceldex\\\":{\\\"name\\\":\\\"ParcelDex\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/parceldex-logo.png\\\",\\\"total_parcel\\\":0,\\\"success_parcel\\\":0,\\\"cancelled_parcel\\\":0,\\\"success_ratio\\\":0},\\\"redx\\\":{\\\"name\\\":\\\"Redx\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/redx-logo.png\\\",\\\"total_parcel\\\":8,\\\"success_parcel\\\":6,\\\"cancelled_parcel\\\":2,\\\"success_ratio\\\":75},\\\"paperfly\\\":{\\\"name\\\":\\\"PaperFly\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/paperfly-logo.png\\\",\\\"total_parcel\\\":0,\\\"success_parcel\\\":0,\\\"cancelled_parcel\\\":0,\\\"success_ratio\\\":0},\\\"summary\\\":{\\\"total_parcel\\\":27,\\\"success_parcel\\\":24,\\\"cancelled_parcel\\\":3,\\\"success_ratio\\\":88.89}},\\\"reports\\\":[]}\"', '2026-02-27 04:47:55', '[{\"action\":\"Dispatched to Steadfast Courier\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27T10:53:15.066152Z\"},{\"action\":\"Updated order details & items\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27T11:23:09.547385Z\"},{\"action\":\"Changed status to: Order(shipped), Payment(paid)\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27T11:23:45.117313Z\"}]', 'fffffffffffff', 'Shipping Charge: ৳99', 'Website', '[{\"note\":\"Customer valo na.\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27T11:23:09.547538Z\"}]', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36', 'TW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzE0NS4wLjAuMCBTYWZhcmkvNTM3LjM2LWVuLVVTLTE3NDZ4OTgyLTMyLUFzaWEvRGhha2E=', '2026-02-27 04:47:46', '2026-02-27 05:23:45'),
(94, 1, 'ORD-2026-000009', 'Tushar Sheikh', '01774405367', 'ঢাকা সিটির বাহিরে', 1298.00, 'cod', 'pending', 'shipped', '223705438', 'SFR260227ST1D38DD2BD', 'in_review', '\"{\\\"status\\\":\\\"success\\\",\\\"courierData\\\":{\\\"pathao\\\":{\\\"name\\\":\\\"Pathao\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/pathao-logo.png\\\",\\\"total_parcel\\\":0,\\\"success_parcel\\\":0,\\\"cancelled_parcel\\\":0,\\\"success_ratio\\\":0},\\\"steadfast\\\":{\\\"name\\\":\\\"SteadFast\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/steadfast-logo.png\\\",\\\"total_parcel\\\":13,\\\"success_parcel\\\":12,\\\"cancelled_parcel\\\":1,\\\"success_ratio\\\":92.31},\\\"parceldex\\\":{\\\"name\\\":\\\"ParcelDex\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/parceldex-logo.png\\\",\\\"total_parcel\\\":0,\\\"success_parcel\\\":0,\\\"cancelled_parcel\\\":0,\\\"success_ratio\\\":0},\\\"redx\\\":{\\\"name\\\":\\\"Redx\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/redx-logo.png\\\",\\\"total_parcel\\\":8,\\\"success_parcel\\\":6,\\\"cancelled_parcel\\\":2,\\\"success_ratio\\\":75},\\\"paperfly\\\":{\\\"name\\\":\\\"PaperFly\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/paperfly-logo.png\\\",\\\"total_parcel\\\":0,\\\"success_parcel\\\":0,\\\"cancelled_parcel\\\":0,\\\"success_ratio\\\":0},\\\"summary\\\":{\\\"total_parcel\\\":21,\\\"success_parcel\\\":18,\\\"cancelled_parcel\\\":3,\\\"success_ratio\\\":85.71}},\\\"reports\\\":[]}\"', '2026-02-27 05:29:43', '[{\"action\":\"Dispatched to Steadfast Courier\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27T11:29:50.441737Z\"}]', 'gggggggggg', 'Shipping Charge: ৳99', 'Website', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36', 'TW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzE0NS4wLjAuMCBTYWZhcmkvNTM3LjM2LWVuLVVTLTE3NDZ4OTgyLTMyLUFzaWEvRGhha2E=', '2026-02-27 05:29:32', '2026-02-27 05:29:50'),
(95, NULL, 'ORD-69A1A61187FB7', 'ggggg', '01774405367', 'ঢাকা সিটির ভিতর', 1500.00, 'cod', 'pending', 'pending', NULL, NULL, NULL, '\"{\\\"status\\\":\\\"success\\\",\\\"courierData\\\":{\\\"pathao\\\":{\\\"name\\\":\\\"Pathao\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/pathao-logo.png\\\",\\\"total_parcel\\\":6,\\\"success_parcel\\\":6,\\\"cancelled_parcel\\\":0,\\\"success_ratio\\\":100},\\\"steadfast\\\":{\\\"name\\\":\\\"SteadFast\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/steadfast-logo.png\\\",\\\"total_parcel\\\":13,\\\"success_parcel\\\":12,\\\"cancelled_parcel\\\":1,\\\"success_ratio\\\":92.31},\\\"parceldex\\\":{\\\"name\\\":\\\"ParcelDex\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/parceldex-logo.png\\\",\\\"total_parcel\\\":0,\\\"success_parcel\\\":0,\\\"cancelled_parcel\\\":0,\\\"success_ratio\\\":0},\\\"redx\\\":{\\\"name\\\":\\\"Redx\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/redx-logo.png\\\",\\\"total_parcel\\\":8,\\\"success_parcel\\\":6,\\\"cancelled_parcel\\\":2,\\\"success_ratio\\\":75},\\\"paperfly\\\":{\\\"name\\\":\\\"PaperFly\\\",\\\"logo\\\":\\\"https:\\\\\\/\\\\\\/bdcourier.com\\\\\\/c-logo\\\\\\/paperfly-logo.png\\\",\\\"total_parcel\\\":0,\\\"success_parcel\\\":0,\\\"cancelled_parcel\\\":0,\\\"success_ratio\\\":0},\\\"summary\\\":{\\\"total_parcel\\\":27,\\\"success_parcel\\\":24,\\\"cancelled_parcel\\\":3,\\\"success_ratio\\\":88.89}},\\\"reports\\\":[]}\"', '2026-02-27 08:11:39', '[{\"action\":\"Order created via Message\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27T14:11:29.557121Z\"}]', 'fvrrrrrrr fff vvvvv', NULL, 'Message', NULL, NULL, NULL, NULL, '2026-02-27 08:11:29', '2026-02-27 08:11:39'),
(96, NULL, 'ORD-69A1A6922D385', 'gggggg', '01774405367', 'ঢাকা সিটির ভিতর', 1199.00, 'cod', 'pending', 'pending', NULL, NULL, NULL, NULL, NULL, '[{\"action\":\"Order created via Phone\",\"user\":\"Tushar Sheikh\",\"time\":\"2026-02-27T14:13:38.185310Z\"}]', 'ffffffffffff', NULL, 'Phone', NULL, NULL, NULL, NULL, '2026-02-27 08:13:38', '2026-02-27 08:13:38');

-- --------------------------------------------------------

--
-- Table structure for table `order_items`
--

CREATE TABLE `order_items` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `order_id` bigint(20) UNSIGNED NOT NULL,
  `product_id` bigint(20) UNSIGNED DEFAULT NULL,
  `quantity` int(11) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `color` varchar(255) DEFAULT NULL,
  `size` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `order_items`
--

INSERT INTO `order_items` (`id`, `order_id`, `product_id`, `quantity`, `price`, `color`, `size`, `created_at`, `updated_at`) VALUES
(54, 90, 1, 1, 450.00, NULL, NULL, '2026-02-27 03:00:16', '2026-02-27 03:00:16'),
(55, 91, 1, 1, 450.00, NULL, NULL, '2026-02-27 03:02:45', '2026-02-27 03:02:45'),
(57, 90, 4, 2, 1199.00, NULL, NULL, '2026-02-27 03:33:32', '2026-02-27 03:48:35'),
(58, 92, 1, 3, 450.00, NULL, NULL, '2026-02-27 04:32:05', '2026-02-27 04:32:05'),
(59, 93, 1, 1, 450.00, NULL, NULL, '2026-02-27 04:47:46', '2026-02-27 04:47:46'),
(60, 94, 4, 1, 1199.00, 'দ', '1 KG', '2026-02-27 05:29:32', '2026-02-27 05:29:32'),
(61, 95, 3, 1, 1500.00, NULL, NULL, '2026-02-27 08:11:29', '2026-02-27 08:11:29'),
(62, 96, 4, 1, 1199.00, NULL, NULL, '2026-02-27 08:13:38', '2026-02-27 08:13:38');

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `type` enum('general','digital','book') NOT NULL DEFAULT 'general',
  `sku` varchar(255) DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `weight` decimal(8,3) NOT NULL DEFAULT 0.001,
  `discount_type` enum('percent','fixed') DEFAULT NULL,
  `discount_value` decimal(10,2) DEFAULT NULL,
  `is_free_shipping` tinyint(1) NOT NULL DEFAULT 0,
  `short_description` text DEFAULT NULL,
  `description` longtext DEFAULT NULL,
  `thumbnail` varchar(255) DEFAULT NULL,
  `brand_id` bigint(20) UNSIGNED DEFAULT NULL,
  `pages` int(11) DEFAULT NULL,
  `edition` varchar(255) DEFAULT NULL,
  `language` varchar(255) DEFAULT NULL,
  `country` varchar(255) DEFAULT NULL,
  `digital_file` varchar(255) DEFAULT NULL,
  `download_link` varchar(255) DEFAULT NULL,
  `license_key` text DEFAULT NULL,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_description` text DEFAULT NULL,
  `stock_quantity` int(11) NOT NULL DEFAULT 0,
  `has_variants` tinyint(1) NOT NULL DEFAULT 0,
  `status` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `slug`, `type`, `sku`, `price`, `weight`, `discount_type`, `discount_value`, `is_free_shipping`, `short_description`, `description`, `thumbnail`, `brand_id`, `pages`, `edition`, `language`, `country`, `digital_file`, `download_link`, `license_key`, `meta_title`, `meta_description`, `stock_quantity`, `has_variants`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Smartphone X Pro', 'smartphone-x-pro', 'general', 'PHN-001', 500.00, 0.500, 'percent', 10.00, 0, NULL, 'Sourced from the world’s largest mangrove forest, the Sundarbans, this honey is 100% natural and pure. The nectar is collected by bees from diverse wildflowers such as Khalsi, Keora, Bain, Garan, Geoa, and Sundari, giving Sundarban honey its unique taste, color, and exceptional qualities. No chemicals or artificial preservatives are used in this honey. Its color may range from golden to deep brown, and its thickness varies naturally depending on the season and floral sources.', 'products/thumbnails/xx8ocCVohfjDtXZNbU23qwl6hVTFsrFe2DfYLoKV.jpg', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 26, 0, 1, '2026-02-20 04:25:36', '2026-02-27 04:47:46'),
(2, 'আর রাহিকুল মাখতুম', 'mastering-laravel', 'book', 'BOK-001', 1200.00, 1.200, 'fixed', 200.00, 0, 'আমার সোনার বাংলা', 'আমার সোনার বাংলা', 'products/thumbnails/VKanAui5weMoGRIdtUjXAQmptprYlCGMe7i34vpA.webp', NULL, 450, '2nd Edition', 'English', NULL, NULL, NULL, NULL, NULL, NULL, 0, 0, 1, '2026-02-20 04:25:36', '2026-02-20 18:20:16'),
(3, 'UI/UX Design Template', 'ui-ux-design-template', 'digital', 'DIG-001', 1500.00, 0.001, 'fixed', 0.00, 1, 'Figma dashboard template.', NULL, 'products/thumbnails/iPL07G9EY54Xt4uFwpIOIWkBF65LqQSV8fvi937f.webp', NULL, NULL, NULL, NULL, NULL, NULL, 'https://example.com/download/template.zip', NULL, NULL, NULL, 9998, 0, 1, '2026-02-20 04:25:36', '2026-02-20 08:58:48'),
(4, 'ggggg', 'ggggg-ceTe', 'general', 'klk', 1199.00, 0.001, NULL, NULL, 0, NULL, 'ff', 'products/thumbnails/D6sGzHxFZY7YpFsUuavcQsBcFp4fxTYw6eH1PXKB.webp', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 0, 1, 1, '2026-02-20 06:42:48', '2026-02-21 07:05:41'),
(7, 'Sukkari Mufattal Dates', 'medjol-dates-QCSY', 'book', NULL, 1200.00, 0.001, 'percent', 10.00, 0, 'f', 'f', 'products/thumbnails/6H0d3y5Whb2ybonycjvRf8DQB7BKldteumLdOVCS.png', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 0, 0, 1, '2026-02-20 18:21:10', '2026-02-24 12:29:10');

-- --------------------------------------------------------

--
-- Table structure for table `product_images`
--

CREATE TABLE `product_images` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `product_id` bigint(20) UNSIGNED NOT NULL,
  `image_path` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `product_images`
--

INSERT INTO `product_images` (`id`, `product_id`, `image_path`, `created_at`, `updated_at`) VALUES
(14, 7, 'products/gallery/Y6fAXWTFrXXlGFQSdjVhwmWfrhvZnEKT5J6taN9d.webp', '2026-02-20 18:44:17', '2026-02-20 18:44:17'),
(15, 7, 'products/gallery/AB45ZMGwnfznVkIt1LNi91N6tm2VLWCHe1SNP11v.jpg', '2026-02-20 18:44:17', '2026-02-20 18:44:17'),
(16, 7, 'products/gallery/BpwW0MOG4LqMy7fkTVahRrFxiA4pmLSMyZBHccod.webp', '2026-02-20 18:44:17', '2026-02-20 18:44:17'),
(21, 7, 'products/gallery/zqcwzQrdzuTMqCkLzf20F48ygIvBw1F2erVKc0K8.png', '2026-02-20 18:51:36', '2026-02-20 18:51:36'),
(22, 7, 'products/gallery/qS1gELOWFnS4sQ0ukWews8FAOF4D8Cwg6fu8ygZI.png', '2026-02-20 18:51:36', '2026-02-20 18:51:36'),
(24, 2, 'products/gallery/1bUgKpz4P5KGPWjfiynSM2axJmUoUmrA8kXce7xM.jpg', '2026-02-24 12:28:01', '2026-02-24 12:28:01'),
(25, 1, 'products/gallery/way0JA1T47pDCm3LcBvcmfGHLC24nEJyfoqFjtQR.jpg', '2026-02-25 12:45:56', '2026-02-25 12:45:56');

-- --------------------------------------------------------

--
-- Table structure for table `product_publication`
--

CREATE TABLE `product_publication` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `product_id` bigint(20) UNSIGNED NOT NULL,
  `publication_id` bigint(20) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `product_publication`
--

INSERT INTO `product_publication` (`id`, `product_id`, `publication_id`) VALUES
(1, 2, 1);

-- --------------------------------------------------------

--
-- Table structure for table `product_variants`
--

CREATE TABLE `product_variants` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `product_id` bigint(20) UNSIGNED NOT NULL,
  `color_id` bigint(20) UNSIGNED DEFAULT NULL,
  `size_id` bigint(20) UNSIGNED DEFAULT NULL,
  `stock_quantity` int(11) NOT NULL DEFAULT 0,
  `price_adjustment` decimal(10,2) NOT NULL DEFAULT 0.00,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `product_variants`
--

INSERT INTO `product_variants` (`id`, `product_id`, `color_id`, `size_id`, `stock_quantity`, `price_adjustment`, `created_at`, `updated_at`) VALUES
(59, 4, 1, 1, 0, 0.00, '2026-02-20 14:01:36', '2026-02-20 14:01:36'),
(60, 4, 1, 2, 0, 0.00, '2026-02-20 14:01:36', '2026-02-20 14:01:36'),
(61, 4, 2, 1, 0, 0.00, '2026-02-20 14:01:36', '2026-02-20 14:01:36'),
(62, 4, 2, NULL, 0, 0.00, '2026-02-20 14:01:36', '2026-02-20 14:01:36');

-- --------------------------------------------------------

--
-- Table structure for table `publications`
--

CREATE TABLE `publications` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `publications`
--

INSERT INTO `publications` (`id`, `name`, `description`, `image`, `created_at`, `updated_at`) VALUES
(1, 'মাকতাবায়ে যাকারিয়া প্রকাশনি', 'g books price in Bangladesh', NULL, '2026-02-20 09:51:43', '2026-02-20 12:52:50');

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('9fZErZ22yGHrlNeRVvH4paMIqyrkR1pHZL0Jlrx1', 1, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36', 'YTo0OntzOjY6Il90b2tlbiI7czo0MDoiN1lOdjZOTUhjZ2dmMkFyNlA2bzdUQnJVNzdJQ0JZNHpFY1FVOExuQyI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6NDU6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMC9hZG1pbi9vcmRlcnMvOTAvaW52b2ljZSI7czo1OiJyb3V0ZSI7czoyMDoiYWRtaW4ub3JkZXJzLmludm9pY2UiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX1zOjUwOiJsb2dpbl93ZWJfNTliYTM2YWRkYzJiMmY5NDAxNTgwZjAxNGM3ZjU4ZWE0ZTMwOTg5ZCI7aToxO30=', 1772192577),
('LEy2ckOdtcAh6jSXKIzJA93VfUcSZEAUnT1P6LzV', 1, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36', 'YTo1OntzOjY6Il90b2tlbiI7czo0MDoidklkUzRzSW5tMEJqRncyZ1JNTDRSd0hxN0tNd2tDZHVTY08xNElsTiI7czozOiJ1cmwiO2E6MTp7czo4OiJpbnRlbmRlZCI7czozNzoiaHR0cDovLzEyNy4wLjAuMTo4MDAwL2FkbWluL29yZGVycy85MCI7fXM6OToiX3ByZXZpb3VzIjthOjI6e3M6MzoidXJsIjtzOjI3OiJodHRwOi8vMTI3LjAuMC4xOjgwMDAvbG9naW4iO3M6NToicm91dGUiO3M6NToibG9naW4iO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX1zOjUwOiJsb2dpbl93ZWJfNTliYTM2YWRkYzJiMmY5NDAxNTgwZjAxNGM3ZjU4ZWE0ZTMwOTg5ZCI7aToxO30=', 1772201217),
('lZqO5vIZTp7WWZyUeKTSJx87r5wjvWfh31fbNBzi', 1, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36', 'YTo0OntzOjY6Il90b2tlbiI7czo0MDoiUVBQTlJjQ2xQS2VyNG81S0dXc2RCbkVRdkxHeUg2aFZma2d4TzhmNiI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6Mzc6Imh0dHA6Ly9sb2NhbGhvc3Q6ODAwMC9hZG1pbi9kYXNoYm9hcmQiO3M6NToicm91dGUiO3M6MTU6ImFkbWluLmRhc2hib2FyZCI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fXM6NTA6ImxvZ2luX3dlYl81OWJhMzZhZGRjMmIyZjk0MDE1ODBmMDE0YzdmNThlYTRlMzA5ODlkIjtpOjE7fQ==', 1772202190),
('xtfD7RCT5EkLFAHfdhZKa3Z3XB3wApjIM0plWSFt', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36 Edg/145.0.0.0', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiZVF4NzlCVTROWjdHemtaNjVNcXl2Wlluek12bmtvajFnQWxRUEtqQSI7czo5OiJfcHJldmlvdXMiO2E6Mjp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7czo1OiJyb3V0ZSI7czo0OiJob21lIjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1772182965);

-- --------------------------------------------------------

--
-- Table structure for table `settings`
--

CREATE TABLE `settings` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `key` varchar(255) NOT NULL,
  `value` text DEFAULT NULL,
  `group` varchar(255) NOT NULL DEFAULT 'general',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `settings`
--

INSERT INTO `settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES
(1, 'site_name', 'BismillahBazar.bd', 'general', '2026-02-21 11:59:00', '2026-02-21 13:56:48'),
(2, 'site_email', 'tushar.mktjnu@gmail.com', 'general', '2026-02-21 11:59:00', '2026-02-21 12:14:40'),
(3, 'site_phone', '01774405368', 'general', '2026-02-21 11:59:00', '2026-02-24 05:06:42'),
(4, 'site_address', 'tushar.mktjnu@gmail.com', 'general', '2026-02-21 11:59:00', '2026-02-21 12:14:40'),
(5, 'seo_meta_title', 'fff', 'seo', '2026-02-21 11:59:00', '2026-02-21 12:15:10'),
(6, 'seo_meta_description', 'fff', 'seo', '2026-02-21 11:59:00', '2026-02-21 12:15:10'),
(7, 'seo_meta_keywords', 'ffff', 'seo', '2026-02-21 11:59:00', '2026-02-21 12:15:10'),
(8, 'mail_mailer', 'smtp', 'mail', '2026-02-21 11:59:00', '2026-02-21 11:59:00'),
(9, 'mail_host', NULL, 'mail', '2026-02-21 11:59:00', '2026-02-21 11:59:00'),
(10, 'mail_port', NULL, 'mail', '2026-02-21 11:59:00', '2026-02-21 11:59:00'),
(11, 'mail_username', NULL, 'mail', '2026-02-21 11:59:00', '2026-02-21 11:59:00'),
(12, 'mail_password', NULL, 'mail', '2026-02-21 11:59:00', '2026-02-21 11:59:00'),
(13, 'mail_encryption', 'tls', 'mail', '2026-02-21 11:59:00', '2026-02-21 11:59:00'),
(14, 'mail_from_address', NULL, 'mail', '2026-02-21 11:59:00', '2026-02-21 11:59:00'),
(15, 'mail_from_name', NULL, 'mail', '2026-02-21 11:59:00', '2026-02-21 11:59:00'),
(16, 'social_facebook', 'https://www.facebook.com/', 'social', '2026-02-21 11:59:00', '2026-02-21 12:33:48'),
(17, 'social_twitter', NULL, 'social', '2026-02-21 11:59:00', '2026-02-21 11:59:00'),
(18, 'social_instagram', NULL, 'social', '2026-02-21 11:59:00', '2026-02-21 11:59:00'),
(19, 'social_linkedin', NULL, 'social', '2026-02-21 11:59:00', '2026-02-21 11:59:00'),
(20, 'site_logo', 'settings/tz3rcemrqxPYqEngI581hZveAdIGjyHEZd3C9WGc.webp', 'general', '2026-02-21 12:01:11', '2026-02-21 12:20:50'),
(21, 'site_favicon', 'settings/6qBQFUHSHATBJ2CL8fCUuY0aezVLJdizPo2vifGB.jpg', 'general', '2026-02-21 12:01:11', '2026-02-24 14:44:59'),
(22, 'script_gtm_head', NULL, 'scripts', '2026-02-21 12:40:29', '2026-02-24 05:09:35'),
(23, 'script_gtm_body', NULL, 'scripts', '2026-02-21 12:40:29', '2026-02-24 05:09:35'),
(24, 'script_google_analytics', NULL, 'scripts', '2026-02-21 12:40:29', '2026-02-24 05:09:35'),
(25, 'script_meta_pixel', '<!-- Meta Pixel Code -->\r\n<script>\r\n!function(f,b,e,v,n,t,s)\r\n{if(f.fbq)return;n=f.fbq=function(){n.callMethod?\r\nn.callMethod.apply(n,arguments):n.queue.push(arguments)};\r\nif(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version=\'2.0\';\r\nn.queue=[];t=b.createElement(e);t.async=!0;\r\nt.src=v;s=b.getElementsByTagName(e)[0];\r\ns.parentNode.insertBefore(t,s)}(window, document,\'script\',\r\n\'https://connect.facebook.net/en_US/fbevents.js\');\r\nfbq(\'init\', \'414153544734822\');\r\nfbq(\'track\', \'PageView\');\r\n</script>\r\n<noscript><img height=\"1\" width=\"1\" style=\"display:none\"\r\nsrc=\"https://www.facebook.com/tr?id=414153544734822&ev=PageView&noscript=1\"\r\n/></noscript>\r\n<!-- End Meta Pixel Code -->', 'scripts', '2026-02-21 12:40:29', '2026-02-24 05:13:16'),
(26, 'script_tiktok_pixel', NULL, 'scripts', '2026-02-21 12:40:29', '2026-02-24 05:09:35'),
(27, 'script_custom_head', NULL, 'scripts', '2026-02-21 12:40:29', '2026-02-24 05:09:35'),
(28, 'script_custom_body', NULL, 'scripts', '2026-02-21 12:40:29', '2026-02-24 05:09:35'),
(29, 'floating_whatsapp', '01774405368', 'contact', '2026-02-21 14:26:26', '2026-02-24 05:09:35'),
(30, 'floating_messenger', NULL, 'contact', '2026-02-21 14:26:26', '2026-02-24 05:09:35'),
(31, 'floating_phone', '01774405368', 'contact', '2026-02-21 14:26:26', '2026-02-24 05:09:35'),
(32, 'top_banner_text', NULL, 'navbar', '2026-02-24 05:09:35', '2026-02-25 12:33:39'),
(33, 'top_banner_link_text', NULL, 'navbar', '2026-02-24 05:09:35', '2026-02-25 12:33:39'),
(34, 'search_placeholder', NULL, 'navbar', '2026-02-24 05:09:35', '2026-02-24 05:09:35'),
(35, 'newsletter_title', 'আমদের সাথে থাকুন', 'footer', '2026-02-24 05:09:35', '2026-02-24 05:12:05'),
(36, 'newsletter_subtitle', NULL, 'footer', '2026-02-24 05:09:35', '2026-02-24 05:09:35'),
(37, 'site_description', '100% authentic dates, premium ghee, raw honey, and wholesome groceries sourced directly for your family....', 'footer', '2026-02-24 05:09:35', '2026-02-24 05:12:34'),
(38, 'copyright_text', NULL, 'footer', '2026-02-24 05:09:35', '2026-02-24 05:09:35');

-- --------------------------------------------------------

--
-- Table structure for table `shipping_methods`
--

CREATE TABLE `shipping_methods` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `base_charge` decimal(8,2) NOT NULL DEFAULT 0.00,
  `base_weight` decimal(8,2) NOT NULL DEFAULT 1.00,
  `additional_charge_per_kg` decimal(8,2) NOT NULL DEFAULT 0.00,
  `free_delivery_threshold` decimal(10,2) DEFAULT NULL,
  `status` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `shipping_methods`
--

INSERT INTO `shipping_methods` (`id`, `name`, `base_charge`, `base_weight`, `additional_charge_per_kg`, `free_delivery_threshold`, `status`, `created_at`, `updated_at`) VALUES
(4, 'ঢাকা সিটির বাহিরে', 99.00, 1.00, 20.00, NULL, 1, '2026-02-20 16:15:25', '2026-02-27 02:33:19'),
(5, 'ঢাকা সিটির ভিতর', 59.00, 1.00, 20.00, NULL, 1, '2026-02-20 16:15:45', '2026-02-27 02:33:16');

-- --------------------------------------------------------

--
-- Table structure for table `sizes`
--

CREATE TABLE `sizes` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `code` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sizes`
--

INSERT INTO `sizes` (`id`, `name`, `code`, `created_at`, `updated_at`) VALUES
(1, '1 KG', '১ কেজি', '2026-02-20 07:30:08', '2026-02-20 07:30:08'),
(2, '২ কেজি', '২ কেজি', '2026-02-20 07:30:20', '2026-02-20 07:30:20');

-- --------------------------------------------------------

--
-- Table structure for table `sliders`
--

CREATE TABLE `sliders` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `subtitle` varchar(255) DEFAULT NULL,
  `image` varchar(255) NOT NULL,
  `link` varchar(255) DEFAULT NULL,
  `order` int(11) NOT NULL DEFAULT 0,
  `status` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sliders`
--

INSERT INTO `sliders` (`id`, `title`, `subtitle`, `image`, `link`, `order`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Asas', 'sss', 'sliders/uwBpcpZFlqZ2Wd0WxMbMSE855OfnGTnVsvDI0yzN.jpg', 'http://localhost:8000/admin/sliders/create', 1, 1, '2026-02-20 17:43:24', '2026-02-27 02:21:09'),
(2, NULL, NULL, 'sliders/xTmhv6XgyZvlMc5whmSJYSUkZ0O3OHD2hf5Nckvq.webp', NULL, 2, 1, '2026-02-21 00:02:17', '2026-02-21 00:02:17'),
(3, NULL, NULL, 'sliders/6dJeSWklvtifol9THPv49DR1lIpIblNCOIKD0lwE.webp', NULL, 3, 1, '2026-02-21 00:07:28', '2026-02-21 00:08:06'),
(4, NULL, NULL, 'sliders/16iklwTafGbA0WnkK6ki3P187FsBnFKICq48YRv9.jpg', NULL, 4, 1, '2026-02-21 00:36:59', '2026-02-21 00:40:40'),
(5, NULL, NULL, 'sliders/vvswoI9ISumxz5is6A3YlmJidfBE3sgRk53xo1vh.png', NULL, 5, 1, '2026-02-21 00:42:43', '2026-02-21 00:43:51');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `role` enum('admin','staff','user') NOT NULL DEFAULT 'user',
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `role`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Tushar Sheikh', 'admin@naabamart.com', 'admin', NULL, '$2y$12$ON0xLBDy4iklBkU2UXAbVON5UX/kgiVggVtzv9TlMKxOufVBmV7CC', NULL, '2026-02-20 04:25:35', '2026-02-20 04:25:35'),
(2, 'Test Customer', 'customer@example.com', 'user', NULL, '$2y$12$sKL5eDzov.0uVBQcNx2acuNCMa8leNosvUvwFP/sCxTN.HAr1L8nK', NULL, '2026-02-20 04:25:35', '2026-02-20 04:25:35'),
(3, 'Jane Doe', 'jane@example.com', 'user', NULL, '$2y$12$HQrlZhK5q4bPTbJPxm.9newFr0Q4qR0xkoK48bNim73kLQhUvoFU6', NULL, '2026-02-20 04:25:35', '2026-02-20 04:25:35'),
(4, 'staff', 'a@hmail.com', 'staff', NULL, '$2y$12$H.8/AJuCPQL7SQ1RlihXbOQLxz99hP3GMOPZrvia9ScJi8Rwlxb0K', NULL, '2026-02-22 01:29:59', '2026-02-22 01:29:59');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `authors`
--
ALTER TABLE `authors`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `author_product`
--
ALTER TABLE `author_product`
  ADD PRIMARY KEY (`id`),
  ADD KEY `author_product_product_id_foreign` (`product_id`),
  ADD KEY `author_product_author_id_foreign` (`author_id`);

--
-- Indexes for table `brands`
--
ALTER TABLE `brands`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`),
  ADD KEY `categories_parent_id_foreign` (`parent_id`);

--
-- Indexes for table `category_product`
--
ALTER TABLE `category_product`
  ADD PRIMARY KEY (`id`),
  ADD KEY `category_product_product_id_foreign` (`product_id`),
  ADD KEY `category_product_category_id_foreign` (`category_id`);

--
-- Indexes for table `colors`
--
ALTER TABLE `colors`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `courier_histories`
--
ALTER TABLE `courier_histories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `courier_histories_phone_unique` (`phone`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `orders_order_number_unique` (`order_number`),
  ADD KEY `orders_user_id_foreign` (`user_id`);

--
-- Indexes for table `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_items_order_id_foreign` (`order_id`),
  ADD KEY `order_items_product_id_foreign` (`product_id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `products_slug_unique` (`slug`),
  ADD KEY `products_brand_id_foreign` (`brand_id`);

--
-- Indexes for table `product_images`
--
ALTER TABLE `product_images`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_images_product_id_foreign` (`product_id`);

--
-- Indexes for table `product_publication`
--
ALTER TABLE `product_publication`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_publication_product_id_foreign` (`product_id`),
  ADD KEY `product_publication_publication_id_foreign` (`publication_id`);

--
-- Indexes for table `product_variants`
--
ALTER TABLE `product_variants`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_variants_product_id_foreign` (`product_id`),
  ADD KEY `product_variants_color_id_foreign` (`color_id`),
  ADD KEY `product_variants_size_id_foreign` (`size_id`);

--
-- Indexes for table `publications`
--
ALTER TABLE `publications`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `settings`
--
ALTER TABLE `settings`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `settings_key_unique` (`key`);

--
-- Indexes for table `shipping_methods`
--
ALTER TABLE `shipping_methods`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `sizes`
--
ALTER TABLE `sizes`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `sliders`
--
ALTER TABLE `sliders`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `authors`
--
ALTER TABLE `authors`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `author_product`
--
ALTER TABLE `author_product`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `brands`
--
ALTER TABLE `brands`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `category_product`
--
ALTER TABLE `category_product`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `colors`
--
ALTER TABLE `colors`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `courier_histories`
--
ALTER TABLE `courier_histories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=97;

--
-- AUTO_INCREMENT for table `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=63;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `product_images`
--
ALTER TABLE `product_images`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT for table `product_publication`
--
ALTER TABLE `product_publication`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `product_variants`
--
ALTER TABLE `product_variants`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=67;

--
-- AUTO_INCREMENT for table `publications`
--
ALTER TABLE `publications`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `settings`
--
ALTER TABLE `settings`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=39;

--
-- AUTO_INCREMENT for table `shipping_methods`
--
ALTER TABLE `shipping_methods`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `sizes`
--
ALTER TABLE `sizes`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `sliders`
--
ALTER TABLE `sliders`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `author_product`
--
ALTER TABLE `author_product`
  ADD CONSTRAINT `author_product_author_id_foreign` FOREIGN KEY (`author_id`) REFERENCES `authors` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `author_product_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `categories`
--
ALTER TABLE `categories`
  ADD CONSTRAINT `categories_parent_id_foreign` FOREIGN KEY (`parent_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `category_product`
--
ALTER TABLE `category_product`
  ADD CONSTRAINT `category_product_category_id_foreign` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `category_product_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_order_id_foreign` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `order_items_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `products_brand_id_foreign` FOREIGN KEY (`brand_id`) REFERENCES `brands` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `product_images`
--
ALTER TABLE `product_images`
  ADD CONSTRAINT `product_images_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `product_publication`
--
ALTER TABLE `product_publication`
  ADD CONSTRAINT `product_publication_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `product_publication_publication_id_foreign` FOREIGN KEY (`publication_id`) REFERENCES `publications` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `product_variants`
--
ALTER TABLE `product_variants`
  ADD CONSTRAINT `product_variants_color_id_foreign` FOREIGN KEY (`color_id`) REFERENCES `colors` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `product_variants_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `product_variants_size_id_foreign` FOREIGN KEY (`size_id`) REFERENCES `sizes` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
