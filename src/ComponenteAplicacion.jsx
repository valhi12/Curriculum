import React from "react";

function Componentes() {
    return (
        <div className="App">
            <header className="header">
                <div className="fondo-header"></div>
                <div className="header-content">
                    <h1>Valeria Hidalgo Aguilar</h1>
                    <p>Curriculum</p>

                    <nav className="nav">
                        <a href="#contact">Contacto </a>
                        <a href="#formacion">Formacion</a>
                        <a href="#portfolio">Porfolio</a>
                        <a href="#skills">Competencias profesionales</a>
                    </nav>
                </div>
            </header>

            <main>

                <section id="contact" className="contact-section">
                    <h2>Informacion personal</h2>

                    <div class="contenedor-tarjetas">
                        <div class="tarjetaFecha">
                            <span class="etiqueta">Fecha de nacimiento:</span>
                            <p class="dato">16 de junio de 2006 (19 años)</p>
                        </div>
                        <div class="tarjetaLocalidad">
                            <span class="etiqueta">Localidad</span>
                            <p class="dato">Gelves, Sevilla C.P. 41120</p>
                        </div>
                        <div class="tarjetaTelefono">
                            <span class="etiqueta">Telefono</span>
                            <p class="dato">621 22 49 75</p>
                        </div>
                        <div class="tarjetaEmail">
                            <span class="etiqueta">Email</span>
                            <p class="dato">valhi09@gmail.com</p>
                        </div>
                        <div class="tarjetaPerfil">
                            <span class="etiqueta">LinkedIn</span><br/>
                            <a href="https://www.linkedin.com/in/valeria06/" target="_blank">Mi Perfil</a>
                        </div>
    
                    </div>
                   
                </section>



                <section id="formacion" className="formacion-section">
                    <h2>Formacion</h2>
                    <div className="formacion-content">

                        <div className="portfolio-item">
                            <h3>Técnico Superior en Desarrollo de Aplicaciones Web</h3>
                            <p>Cursando actualmente en el IES Sotero Hernández (San Juan de Aznalfarache - Sevilla)</p>
                            <a href="https://iessoterohernandez.es/" target="_blank">Ir al centro</a>
                        </div>

                        <div className="portfolio-item">
                            <h3>Bachillerato</h3>
                            <p>Modalidad Ciencias de la Salud en los años 2022-2024, en el IES Antonio Álvarez López (Gelves - Sevilla)</p>
                            <a href="https://blogsaverroes.juntadeandalucia.es/iesantonioalvarezlopez/" target="_blank">Ir al centro</a>
                        </div>

                        <div className="portfolio-item">
                            <h3>Nivel Básico de Prevención de Riesgos Laborales</h3>
                            <p>Obtenido a través del módulo de Itinerario Personal para la Empleabilidad (IPE 1) del ciclo formativo de DAW.</p>
                            <a href="https://iessoterohernandez.es/" target="_blank">Ir al centro</a>
                        </div>

                        <div className="portfolio-item">
                            <h3>Inglés</h3>
                            <p>Inglés B2 Cambridge Professional Working Proficiency.</p>
                        </div>

                    </div>
                </section>

                <section id="portfolio" className="portfolio-section">
                    <h2>Portfolio</h2>
                    <div className="portfolio-content">

                        <div className="formacion-item">
                            <h3>Empresa</h3>
                            <p>Desarrollo de una aplicación Web con Maven que muestra una página principal estática con un menú </p>
                            <a href="https://github.com/valhi12/Ejercicio-Empresa-Servidor" target="_blank">Ver proyecto</a>
                        </div>

                        <div className="formacion-item">
                            <h3>Crud Java</h3>
                            <p>Práctica guiada basada en crear un Crud Java Web usando Servlets y JSPs siguiendo los pasos de una práctica guiada.</p>
                            <a href="https://github.com/valhi12/Crud-Java" target="_blank">Ver proyecto</a>
                        </div>

                    </div>
                </section>

                <section id="skills" className="skills-section">
                    <h2>Competencias profesionales</h2>
                    <ul className="skills-list">
                        <li>Java</li>
                        <li>HTML / CSS</li>
                        <li>React</li>
                        <li>MySQL</li>
                        <li>GitHub</li>
                        <li>JavaScript</li>
                        <li>Bootstrap</li>
                    </ul>
                </section>


            </main>

        </div>
    )
}

export default Componentes;