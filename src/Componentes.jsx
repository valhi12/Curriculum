import React from "react";
import { useTranslation } from 'react-i18next'; 

function Componentes() {
    const { t, i18n } = useTranslation();

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    };

    return (
        <div className="App">

        
            <div className="language-switcher">
                <button onClick={() => changeLanguage('es')}>🇪🇸 ES</button>
                <button onClick={() => changeLanguage('en')}>🇬🇧 EN</button>
            </div>


            <header className="header">
                <div className="fondo-header"></div>
                <div className="header-content">
                    <h1>{t('name')}</h1>
                    <p>{t('job_title')}</p>

                    <nav className="nav">
                        <a href="#contact">{t('nav_contact')} </a>
                        <a href="#formacion">{t('nav_formacion')}</a>
                        <a href="#portfolio">{t('nav_portfolio')}</a>
                        <a href="#skills">{t('nav_skills')}</a>
                    </nav>
                </div>
            </header>

            <main>

                <section id="contact" className="contact-section">
                    <h2>{t('title_personal_info')}</h2>

                    <div className="contenedor-tarjetas">
                        <div className="tarjetaFecha">
                            <span className="etiqueta">{t('label_dob')}</span>
                            <p className="dato">{t('data_dob')}</p>
                        </div>
                        <div className="tarjetaLocalidad">
                            <span className="etiqueta">{t('label_location')}</span>
                            <p className="dato">{t('data_location')}</p>
                        </div>
                        <div className="tarjetaTelefono">
                            <span className="etiqueta">{t('label_phone')}</span>
                            <p className="dato">{t('data_phone')}</p>
                        </div>
                        <div className="tarjetaEmail">
                            <span className="etiqueta">{t('label_email')}</span>
                            <p className="dato">{t('data_email')}</p>
                        </div>
                        <div className="tarjetaPerfil">
                            <span className="etiqueta">LinkedIn</span><br/>
                            <a href="https://www.linkedin.com/in/valeria06/" target="_blank">{t('link_linkedin')}</a>
                        </div>
                    </div>
                </section>


                <section id="formacion" className="formacion-section">
                    <h2>{t('title_formacion')}</h2>
                    <div className="formacion-content">

                        <div className="portfolio-item">
                            <h3>{t('form_title_daw')}</h3>
                            <p>{t('form_desc_daw')}</p>
                            <a href="https://iessoterohernandez.es/" target="_blank">{t('btn_go_center')}</a>
                        </div>

                        <div className="portfolio-item">
                            <h3>{t('form_title_bach')}</h3>
                            <p>{t('form_desc_bach')}</p>
                            <a href="https://blogsaverroes.juntadeandalucia.es/iesantonioalvarezlopez/" target="_blank">{t('btn_go_center')}</a>
                        </div>

                        <div className="portfolio-item">
                            <h3>{t('form_title_risks')}</h3>
                            <p>{t('form_desc_risks')}</p>
                            <a href="https://iessoterohernandez.es/" target="_blank">{t('btn_go_center')}</a>
                        </div>

                        <div className="portfolio-item">
                            <h3>{t('form_title_english')}</h3>
                            <p>{t('form_desc_english')}</p>
                        </div>

                    </div>
                </section>

        
                <section id="portfolio" className="portfolio-section">
                    <h2>{t('title_portfolio')}</h2>
                    <div className="portfolio-content">

                        <div className="formacion-item">
                            <h3>{t('port_title_empresa')}</h3>
                            <p>{t('port_desc_empresa')}</p>
                            <a href="https://github.com/valhi12/Ejercicio-Empresa-Servidor" target="_blank">{t('btn_view_project')}</a>
                        </div>

                        <div className="formacion-item">
                            <h3>{t('port_title_crud')}</h3>
                            <p>{t('port_desc_crud')}</p>
                            <a href="https://blogsaverroes.juntadeandalucia.es/iesantonioalvarezlopez/" target="_blank">{t('btn_view_project')}</a>
                        </div>

                    </div>
                </section>

                <section id="skills" className="skills-section">
                    <h2>{t('title_skills')}</h2>
                    <ul className="skills-list">
                        <li>{t('skill_java')}</li>
                        <li>{t('skill_html_css')}</li>
                        <li>{t('skill_react')}</li>
                        <li>{t('skill_mysql')}</li>
                        <li>{t('skill_github')}</li>
                        <li>{t('skill_javascript')}</li>
                        <li>{t('skill_bootstrap')}</li>
                    </ul>
                </section>

            </main>

        </div>
    )
}

export default Componentes;