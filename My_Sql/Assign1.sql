Create database mern_web_db;
use mern_web_db;

CREATE TABLE departments (
    department_id INT PRIMARY KEY AUTO_INCREMENT,
    department_name VARCHAR(50) NOT NULL,
    location VARCHAR(50) NOT NULL UNIQUE
);


create table users(
    id int primary key auto_increment,
    firstname varchar(50) not null,
    lastname varchar(50) not null,
    email varchar(100) not null unique,
    phone varchar(15) unique,
    city varchar(50) not null,
    role enum('ADMIN','STAFF') not null default 'STAFF',
    is_active boolean not null default true,
    department_id int,
    foreign key(department_id) references departments(department_id),
    created_at timestamp default current_timestamp
);
---2
INSERT INTO departments (department_name, location)
VALUES
('IT', 'Pune'),
('HR', 'Mumbai'),
('Finance', 'Nashik'),
('Marketing', 'Nagpur'),
('Sales', 'Kolhapur');

insert into users(firstname,lastname,email,phone,city,role,department_id) values
('Rahul', 'Patil', 'rahul@example.com', '9000000001', 'Pune', 'ADMIN', 1),
('Priya', 'Sharma', 'priya@example.com', '9000000002', 'Mumbai', 'STAFF', 2),
('Amit', 'Deshmukh', 'amit@example.com', '9000000003', 'Pune', 'STAFF', 1),
('Sneha', 'Joshi', 'sneha@example.com', '9000000004', 'Nashik', 'STAFF', 3),
('Rohan', 'Shinde', 'rohan@example.com', '9000000005', 'Mumbai', 'ADMIN', 2),
('Neha', 'Pawar', 'neha@example.com', '9000000006', 'Pune', 'STAFF', 1),
('Akash', 'Kadam', 'akash@example.com', '9000000007', 'Nagpur', 'STAFF', 4),
('Pooja', 'Jadhav', 'pooja@example.com', '9000000008', 'Kolhapur', 'STAFF', 5),
('Aditya', 'More', 'aditya@example.com', '9000000009', 'Pune', 'STAFF', 1),
('Sakshi', 'Kulkarni', 'sakshi@example.com', '9000000010', 'Mumbai', 'ADMIN', 2);

---3
select * from users 
Join departments on users.department_id = departments.department_id;

--4
select firstname,lastname,email,phone from users;

--5 
select * from users where city ='Pune';
--6
select * from users where city='Pune' and role='STAFF' and is_active=true;

--7 
select * from users where city = 'Nashik' or city ='Mumbai';
--8
SELECT *
FROM users
ORDER BY firstname ASC;

--9
SELECT *
FROM users
ORDER BY id DESC
LIMIT 5;

--10
SELECT
    U.firstname,
    U.lastname,
    D.department_name
FROM users U
INNER JOIN departments D
ON U.department_id = D.department_id;

--11
SELECT
    U.firstname,
    U.lastname,
    D.department_name
FROM users U JOIN departments D 
ON U.department_id = D.department_id
WHERE D.department_name = 'IT';

--12
SELECT
    U.firstname,
    U.lastname,
    D.location
FROM users U JOIN departments D
ON U.department_id = D.department_id
where D.location = 'Mumbai';
--13
SELECT
    u.First_Name,
    u.Last_Name,
    D.Department_Name
FROM users u
INNER JOIN Department D
ON u.Department_ID = D.Department_ID
WHERE u.Role = 'ADMIN';    

--14 
SELECT
    U.firstname,
    U.lastname,
    D.location,
    D.department_name
FROM users U JOIN departments D
ON U.department_id = D.department_id
where D.location = 'Pune';
--15
SELECT
    U.firstname,
    U.lastname,
    D.department_name
FROM users U JOIN departments D
ON U.department_id = D.department_id
order by D.Department_Name ASC;