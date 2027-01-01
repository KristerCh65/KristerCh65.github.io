import { StaticImageData } from "next/image";
import { Text } from "@/app/i18n/language";
import intesaImg from "@/app/images/intesa.jpg";
import moviesSearchImg from "@/app/images/movies-search.jpg";
import carentellImg from "@/app/images/carentell.jpg";
import nortravelImg from "@/app/images/nortravel.jpg";
import facturacionImg from "@/app/images/facturacion.jpg";
import angularTodoImg from "@/app/images/angular-todo.jpg";
import pizzasListsImg from "@/app/images/pizzas-lists.jpg";
import sistemaCalzadoImg from "@/app/images/sistema-calzado.jpg";
import proyectoTbdImg from "@/app/images/proyecto-tbd.jpg";
import mdbsImg from "@/app/images/mdbs.jpg";

export type Project = {
  id: number;
  title: string;
  description: Text;
  image?: StaticImageData;
  technologies: string[];
  // Omit for client work whose source can't be shared publicly
  gitHubLink?: string;
  previewLink?: string;
};

export const projectData: Project[] = [
  {
    id: 1,
    title: "Movies Search",
    description: {
      en: "React app that connects to the OMDb API to search movies by title, list the results and show the details of each movie.",
      es: "App en React que se conecta a la API de OMDb para buscar películas por título, listar los resultados y mostrar el detalle de cada película.",
    },
    image: moviesSearchImg,
    technologies: ["React", "JavaScript", "Bulma", "OMDb API"],
    gitHubLink: "https://github.com/KristerCh65/Search-Movies",
    previewLink: "https://kristerch65.github.io/Search-Movies",
  },
  {
    id: 2,
    title: "Intesa",
    description: {
      en: "Corporate landing page for Intesa, a Honduran technology integration company. Presents the company's mission, vision, services and technology ecosystem, with a contact section.",
      es: "Landing page corporativa para Intesa, empresa hondureña de integración tecnológica. Presenta la misión, visión, servicios y ecosistema tecnológico de la empresa, con una sección de contacto.",
    },
    image: intesaImg,
    technologies: ["Astro", "Tailwind CSS"],
    previewLink: "https://intesa.hn/",
  },
  {
    id: 3,
    title: "Carentell",
    description: {
      en: "Car sales and rental marketplace built with Angular. Users can search and filter vehicles by category, make, model and color, publish their own cars with photos, book rentals on a calendar and buy monthly subscriptions. Uses JWT authentication against a REST API.",
      es: "Marketplace de venta y alquiler de vehículos construido con Angular. Los usuarios pueden buscar y filtrar autos por categoría, marca, modelo y color, publicar sus propios autos con fotos, reservar alquileres en un calendario y adquirir suscripciones mensuales. Usa autenticación JWT contra una API REST.",
    },
    image: carentellImg,
    technologies: ["Angular", "TypeScript", "Bootstrap", "JWT"],
  },
  {
    id: 4,
    title: "Nortravel",
    description: {
      en: "High school project from 2016: prototype website for a fictional transport company, with pages for its mission, vision, fleet and ticket booking. Visual prototype only, it does not process bookings.",
      es: "Proyecto del colegio de 2016: prototipo de sitio web para una empresa de transporte ficticia, con páginas de misión, visión, unidades y reserva de boletos. Es solo un prototipo visual, no procesa reservas.",
    },
    image: nortravelImg,
    technologies: ["HTML", "PHP", "MySQL"],
    gitHubLink: "https://github.com/KristerCh65/nortravel",
    previewLink: "https://kristerch65.github.io/nortravel/index.html",
  },
  {
    id: 5,
    title: "Facturación",
    description: {
      en: "High school project from 2016-2017: PHP and MySQL invoicing system to manage customers, products, salespeople and users, issue invoices with tax and check sales reports. Updated to PHP 8 with prepared statements and hashed passwords.",
      es: "Proyecto del colegio de 2016-2017: sistema de facturación en PHP y MySQL para manejar clientes, productos, vendedores y usuarios, emitir facturas con impuesto y consultar reportes de ventas. Actualizado a PHP 8 con consultas preparadas y contraseñas cifradas.",
    },
    image: facturacionImg,
    technologies: ["PHP", "MySQL", "JavaScript", "jQuery"],
    gitHubLink: "https://github.com/KristerCh65/facturacion",
  },
  {
    id: 6,
    title: "Angular ToDo",
    description: {
      en: "Task list built with Angular to create, edit, complete and delete tasks. The code includes a Cloud Firestore version; the live demo stores tasks only in your browser.",
      es: "Lista de tareas hecha en Angular para crear, editar, completar y borrar tareas. El código incluye una versión con Cloud Firestore; la demo guarda las tareas solo en tu navegador.",
    },
    image: angularTodoImg,
    technologies: ["Angular", "TypeScript", "Bootstrap", "Firebase"],
    gitHubLink: "https://github.com/KristerCh65/angular-ToDo",
    previewLink: "https://kristerch65.github.io/angular-ToDo/",
  },
  {
    id: 7,
    title: "PizzasLists",
    description: {
      en: "ASP.NET Core web API with SQLite to manage a pizzeria menu: list, search, add, edit and delete pizzas. Includes validation, Swagger, automated tests and a web screen. The live demo stores changes only in your browser.",
      es: "API web en ASP.NET Core con SQLite para manejar la carta de una pizzería: listar, buscar, agregar, editar y borrar pizzas. Incluye validaciones, Swagger, pruebas automáticas y una pantalla web. La demo guarda los cambios solo en tu navegador.",
    },
    image: pizzasListsImg,
    technologies: ["C#", ".NET 10", "Entity Framework Core", "SQLite"],
    gitHubLink: "https://github.com/KristerCh65/PizzasLists",
    previewLink: "https://kristerch65.github.io/PizzasLists/",
  },
  {
    id: 8,
    title: "Sistema de Calzado",
    description: {
      en: "C++ console program for a shoe store that manages customers, employees, locations, footwear and jobs. Uses a hand-written doubly linked list with templates, stores data in text files and has automated tests on Windows and Linux.",
      es: "Programa de consola en C++ para una zapatería que maneja clientes, empleados, ubicaciones, calzado y procesos. Usa una lista doblemente enlazada hecha a mano con plantillas, guarda en archivos de texto y tiene pruebas automáticas en Windows y Linux.",
    },
    image: sistemaCalzadoImg,
    technologies: ["C++17", "CMake", "GitHub Actions"],
    gitHubLink: "https://github.com/KristerCh65/sistema-calzado",
  },
  {
    id: 9,
    title: "Tienda de Ropa",
    description: {
      en: "Laravel system to run a clothing store: customers, products, inventory, services, users and purchase orders with discounts that update stock automatically. Started as a university database project in 2019 and completed in 2026 with Laravel 13 and automated tests on MySQL and SQLite.",
      es: "Sistema en Laravel para manejar una tienda de ropa: clientes, artículos, inventario, servicios, usuarios y órdenes de compra con descuento que actualizan las existencias. Empezó como proyecto universitario de bases de datos en 2019 y se completó en 2026 con Laravel 13 y pruebas automáticas en MySQL y SQLite.",
    },
    image: proyectoTbdImg,
    technologies: ["PHP", "Laravel", "MySQL", "Bootstrap"],
    gitHubLink: "https://github.com/KristerCh65/ProyectoTBD",
  },
  {
    id: 10,
    title: "MDBS",
    description: {
      en: "Web database manager for MySQL and SQL Server: browse tables and data, design tables and relationships without writing SQL, and run queries. Started as a university project in 2020 and completed in 2026 in PHP, with automated tests on both database engines. The live demo runs PHP and SQLite in your browser.",
      es: "Gestor web de bases de datos para MySQL y SQL Server: permite ver tablas y datos, diseñar tablas y relaciones sin escribir SQL y ejecutar consultas. Empezó como proyecto universitario en 2020 y se completó en 2026 en PHP, con pruebas automáticas en los dos motores. La demo corre PHP y SQLite en tu navegador.",
    },
    image: mdbsImg,
    technologies: ["PHP", "MySQL", "SQL Server", "JavaScript"],
    gitHubLink: "https://github.com/KristerCh65/ProyectoTBD2020",
    previewLink: "https://kristerch65.github.io/ProyectoTBD2020/",
  },
];
