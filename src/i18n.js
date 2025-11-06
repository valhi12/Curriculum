import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  es: {
    translation: {
      // --- GENERAL ---
      'name': 'Valeria Hidalgo Aguilar',
      'job_title': 'Currículum',
      'btn_go_center': 'Ir al centro',
      'btn_view_project': 'Ver proyecto',

      // --- NAVEGACIÓN Y TÍTULOS ---
      'nav_contact': 'Contacto',
      'nav_formacion': 'Formación',
      'nav_portfolio': 'Portafolio',
      'nav_skills': 'Competencias profesionales',
      'title_personal_info': 'Información personal',
      'title_formacion': 'Formación',
      'title_portfolio': 'Portfolio',
      'title_skills': 'Competencias profesionales',

      // --- INFORMACIÓN PERSONAL (TARJETAS) ---
      'label_dob': 'Fecha de nacimiento:',
      'data_dob': '16 de junio de 2006 (19 años)',
      'label_location': 'Localidad',
      'data_location': 'Gelves, Sevilla C.P. 41120',
      'label_phone': 'Teléfono',
      'data_phone': '621 22 49 75',
      'label_email': 'Email',
      'data_email': 'valhi09@gmail.com', 
      'link_linkedin': 'Mi Perfil',

      // --- CONTENIDO DE FORMACIÓN ---
      'form_title_daw': 'Técnico Superior en Desarrollo de Aplicaciones Web',
      'form_desc_daw': 'Cursando actualmente en el IES Sotero Hernández (San Juan de Aznalfarache - Sevilla)',
      'form_title_bach': 'Bachillerato',
      'form_desc_bach': 'Modalidad Ciencias de la Salud en los años 2022-2024, en el IES Antonio Álvarez López (Gelves - Sevilla)',
      'form_title_risks': 'Nivel Básico de Prevención de Riesgos Laborales',
      'form_desc_risks': 'Obtenido a través del módulo de Itinerario Personal para la Empleabilidad (IPE 1) del ciclo formativo de DAW.',
      'form_title_english': 'Inglés',
      'form_desc_english': 'Inglés B2 Cambridge Professional Working Proficiency.',

      // --- CONTENIDO DE PORTFOLIO ---
      'port_title_empresa': 'Empresa',
      'port_desc_empresa': 'Desarrollo de una aplicación Web con Maven que muestra una página principal estática con un menú.',
      'port_title_crud': 'Crud Java',
      'port_desc_crud': 'Práctica guiada basada en crear un Crud Java Web usando Servlets y JSPs siguiendo los pasos de una práctica guiada.',

      // --- LISTA DE HABILIDADES ---
      'skill_java': 'Java',
      'skill_html_css': 'HTML / CSS',
      'skill_react': 'React',
      'skill_mysql': 'MySQL',
      'skill_github': 'GitHub',
      'skill_javascript': 'JavaScript',
      'skill_bootstrap': 'Bootstrap',
    },
  },
  en: {
    translation: {
      // --- GENERAL ---
      'name': 'Valeria Hidalgo Aguilar',
      'job_title': 'Curriculum Vitae',
      'btn_go_center': 'Go to Center',
      'btn_view_project': 'View project',

      // --- NAVEGACIÓN Y TÍTULOS ---
      'nav_contact': 'Contact',
      'nav_formacion': 'Education',
      'nav_portfolio': 'Portfolio',
      'nav_skills': 'Professional Skills',
      'title_personal_info': 'Personal Information',
      'title_formacion': 'Education',
      'title_portfolio': 'Portfolio',
      'title_skills': 'Professional Skills',

      // --- INFORMACIÓN PERSONAL (TARJETAS) ---
      'label_dob': 'Birthdate:',
      'data_dob': 'June 16, 2006 (19 years old)',
      'label_location': 'Location',
      'data_location': 'Gelves, Seville C.P. 41120',
      'label_phone': 'Phone',
      'data_phone': '621 22 49 75',
      'label_email': 'Email',
      'data_email': 'valhi09@gmail.com',
      'link_linkedin': 'My Profile',

      // --- CONTENIDO DE FORMACIÓN ---
      'form_title_daw': 'Higher Technician in Web Application Development',
      'form_desc_daw': 'Currently studying at IES Sotero Hernández (San Juan de Aznalfarache - Seville)',
      'form_title_bach': 'High School Diploma',
      'form_desc_bach': 'Health Sciences modality in the years 2022-2024, at IES Antonio Álvarez López (Gelves - Seville)',
      'form_title_risks': 'Basic Level of Occupational Risk Prevention',
      'form_desc_risks': 'Obtained through the Personal Employability Itinerary (IPE 1) module of the DAW training cycle.',
      'form_title_english': 'English',
      'form_desc_english': 'English B2 Cambridge Professional Working Proficiency.',

      // --- CONTENIDO DE PORTFOLIO ---
      'port_title_empresa': 'Company Project',
      'port_desc_empresa': 'Development of a Web application with Maven that displays a static main page with a menu.',
      'port_title_crud': 'Java CRUD',
      'port_desc_crud': 'Guided practice based on creating a Java Web CRUD using Servlets and JSPs following the steps of a guided practice.',

      // --- LISTA DE HABILIDADES ---
      'skill_java': 'Java',
      'skill_html_css': 'HTML / CSS',
      'skill_react': 'React',
      'skill_mysql': 'MySQL',
      'skill_github': 'GitHub',
      'skill_javascript': 'JavaScript',
      'skill_bootstrap': 'Bootstrap',
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'es',
    debug: false,
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;