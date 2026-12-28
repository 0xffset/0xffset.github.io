export function About() {
  return (
    <>
      <div className="ab" id="about">
        <h3>
          <span className="es">Resumen</span>
          <span className="en">Abstract</span>
        </h3>
        <p className="es">
          Analista y científico de datos sénior e ingeniero de software científico,
          con experiencia en ingeniería de datos, inteligencia artificial,
          machine learning y desarrollo de aplicaciones orientadas a datos.
          Mi trabajo combina matemáticas aplicadas, computación científica,
          computación cuántica, diseño de algoritmos, optimización,
          criptografía y computación de alto rendimiento (HPC).
          Trabajo con C++, Python, SQL, Spark, Airflow y Kafka, desarrollando
          soluciones eficientes, escalables y fundamentadas en principios
          matemáticos y computacionales.
        </p>

        <p className="en">
          Senior Data Analyst & Scientist and Scientific Software Engineer
          with experience in data engineering, artificial intelligence,
          machine learning research, and data-driven application development.
          My work combines applied mathematics, computational science,
          quantum computing, algorithm design, optimization, cryptography,
          and high-performance computing (HPC).
          I work with C++, Python, SQL, Spark, Airflow, and Kafka to develop
          efficient, scalable solutions grounded in mathematical and
          computational principles.
        </p>
        <p className="kw">
          <i>
            <span className="es">Palabras clave:</span>
            <span className="en">Keywords:</span>
          </i>{" "}
          ETL,{" "}
          <span className="es">
            criptografía, álgebra lineal, cálculo, sistemas distribuidos
          </span>
          <span className="en">
            cryptography, linear algebra, calculus, distributed systems
          </span>
        </p>
      </div>
    </>
  );
}
export function CvMid() {
  return (
    <>
      <div className="th">
        <p>
          <b className="es">Teorema 1.</b>
          <b className="en">Theorem 1.</b>{" "}
          <i className="es">
            Todo problema que vale la pena resolver tiene un modelo de datos.
          </i>
          <i className="en">Every problem worth solving has a data model.</i>
        </p>
        <p className="pf">
          <i className="es">Demostración.</i>
          <i className="en">Proof.</i>{" "}
          <span className="es">Se deja como ejercicio al lector.</span>
          <span className="en">Left as an exercise for the reader.</span> ∎
        </p>
      </div>
      <h2 id="experience">
        <span className="es">Experiencia</span>
        <span className="en">Experience</span>
      </h2>
      <div className="it">
        <div className="h">
          <span>
            <b>Senior Data Analyst</b>, SISALRIL
          </span>
          <span className="d">
            09/2024 – <span className="es">presente</span>
            <span className="en">present</span>
          </span>
        </div>
        <p className="es">
          Pipelines distribuidos y ETL con Spark, PySpark y Airflow; integración
          con Kafka, Docker y Kubernetes; dashboards para decisiones operativas.
        </p>
        <p className="en">
          Distributed pipelines and ETL with Spark, PySpark and Airflow;
          integration with Kafka, Docker and Kubernetes; dashboards for
          operational decisions.
        </p>
      </div>
      <div className="it">
        <div className="h">
          <span>
            <b>Data Analyst</b>,{" "}
            <span className="es">Ministerio de Medio Ambiente</span>
            <span className="en">Ministry of Environment</span>
          </span>
          <span className="d">05/2024 – 09/2024</span>
        </div>
        <p className="es">
          Reportes, ETL automatizados y visualizaciones para públicos técnicos y
          no técnicos.
        </p>
        <p className="en">
          Reporting, automated ETL and visualizations for technical and
          non-technical audiences.
        </p>
      </div>
      <div className="it">
        <div className="h">
          <span>
            <b>Software Developer</b>, Equifax
          </span>
          <span className="d">02/2024 – 05/2024</span>
        </div>
        <p className="es">
          ETL en Python, migración masiva de datos con SQL Server y BCP,
          automatización con PowerShell.
        </p>
        <p className="en">
          Python ETL, large-scale data migration with SQL Server and BCP,
          PowerShell automation.
        </p>
      </div>
      <div className="it">
        <div className="h">
          <span>
            <b>.NET Developer</b>, Mercury Soluciones
          </span>
          <span className="d">11/2022 – 10/2023</span>
        </div>
        <p className="es">
          Aplicaciones empresariales en C#, Razor Pages y MySQL para un cliente
          multinacional agrícola y logístico.
        </p>
        <p className="en">
          Enterprise applications in C#, Razor Pages and MySQL for a
          multinational agriculture and logistics client.
        </p>
      </div>
      <div className="it">
        <div className="h">
          <span>
            <b>Flutter Developer</b>, Lorenzo AC
          </span>
          <span className="d">08/2022 – 11/2022</span>
        </div>
        <p className="es">Apps iOS con Flutter y Dart, APIs REST y pagos.</p>
        <p className="en">
          iOS apps with Flutter and Dart, REST APIs and payments.
        </p>
      </div>

      <h2 id="projects">
        <span className="es">Proyectos</span>
        <span className="en">Projects</span>
      </h2>
      <ol className="ref">
        <li>
          <b>
            <a href="https://github.com/0xffset/sokobo">sokobo ↗</a>
          </b>{" "}
          (2026).{" "}
          <span className="es">
            Un sistema de álgebra computacional (CAS) ligero para la línea de
            comandos.
          </span>
          <span className="en">
            A lightweight computer algebra system (CAS) for the command line.
          </span>{" "}
          <i>C++</i>
        </li>
        <li>
          <b>
            <a href="https://github.com/0xffset/Life-Maze">Life-Maze ↗</a>
          </b>{" "}
          (2024).{" "}
          <span className="es">
            Simulador de autómatas celulares del juego de la vida de Conway (
            <a href="#/simulations/life">ver simulación</a>).
          </span>
          <span className="en">
            Cellular automata simulator for Conway's Game of Life (
            <a href="#/simulations/life">view simulation</a>).
          </span>{" "}
          <i>React, TypeScript</i>
        </li>
        <li>
          <b>
            <a href="https://github.com/0xffset/BlueBerryMath">
              BlueBerryMath ↗
            </a>
          </b>{" "}
          (2020).{" "}
          <span className="es">
            Librería de cálculo, estadística y álgebra lineal.
          </span>
          <span className="en">
            Calculus, statistics and linear algebra library.
          </span>{" "}
          <i>Python, Java, TypeScript</i>
        </li>
        <li>
          <b>
            <a href="https://github.com/0xffset/MinesReact">MinesReact ↗</a>
          </b>{" "}
          (2020).{" "}
          <span className="es">
            Buscaminas con lógica de juego e interfaz dinámica.
          </span>
          <span className="en">
            Minesweeper with game logic and a dynamic UI.
          </span>{" "}
          <i>React</i>
        </li>
      </ol>
    </>
  );
}

export function News() {
  return (
    <>
      <h2 id="news">
        <span className="es">Novedades</span>
        <span className="en">News</span>
      </h2>
      <div className="timeline">
        <time>2026</time>
        <div>
          <span className="es">
            Desarrollé <a href="#projects">sokobo</a>, un sistema de álgebra
            computacional en C++ para la terminal.
          </span>
          <span className="en">
            I built <a href="#projects">sokobo</a>, a command-line computer
            algebra system in C++.
          </span>
        </div>
      </div>
    </>
  );
}

export function Teaching() {
  return (
    <>
      <h2 id="teaching">
        <span className="es">Enseñanza</span>
        <span className="en">Teaching</span>
      </h2>
      <div className="en">
        <p className="teaching-intro">
          Teaching Assistant at the Technological Institute of the Americas
          (ITLA), 1.60 ECTS per course.
        </p>
        <div className="teaching-course">
          <p className="teaching-course-title">Python and Algorithms</p>
          <p className="teaching-terms">Fall 2026 &middot; Spring 2026</p>
        </div>
      </div>
      <div className="es">
        <p className="teaching-intro">
          Asistente docente en el Instituto Tecnológico de las Américas (ITLA), 1,60 ECTS por curso.
        </p>
        <div className="teaching-course">
          <p className="teaching-course-title">Python y Algoritmos </p>
          <p className="teaching-terms">Otoño de 2026 · Primavera de 2026</p>
        </div>
      </div>
    </>
  );
}
export function Education() {
  return (
    <>
      <h2 id="education">
        <span className="es">Formación</span>
        <span className="en">Education</span>
      </h2>
      <ul className="pl">
        <li>
          <b>ITLA</b> · <span className="es">Tecnólogo en Software</span>
          <span className="en">Software Technology</span> (2021–2023) · GPA
          3.9/4.0
        </li>
        <li>
          Stanford · <i>Cryptography I</i> (2024)
        </li>
        <li>
          O'Reilly · <i>Quantum Computing Fundamentals</i> (2022)
        </li>
        <li>
          UC San Diego · <i>Bioinformatics</i> (2021)
        </li>
        <li>Databricks Fundamentals · Azure ML Pipelines · TryHackMe</li>
      </ul>

      <h2 id="awards">
        <span className="es">Reconocimientos</span>
        <span className="en">Awards</span>
      </h2>
      <ul className="pl">
        <li>
          <span className="es">Beca de ciberseguridad</span>
          <span className="en">Cybersecurity scholarship</span> · CNCS /
          Telefónica (2023)
        </li>
        <li>
          <span className="es">Beca de excelencia académica</span>
          <span className="en">Academic excellence scholarship</span> · ITLA
        </li>
        <li>
          <span className="es">Olimpiadas Regionales de Matemáticas</span>
          <span className="en">Regional Mathematics Olympiad</span> (2019–2020)
        </li>
      </ul>

      <h2 id="tools">
        <span className="es">Herramientas</span>
        <span className="en">Toolkit</span>
      </h2>
      <table>
        <tbody>
          <tr>
            <td>
              <span className="es">Lenguajes</span>
              <span className="en">Languages</span>
            </td>
            <td>Python, Go, C++, C#, Java, JavaScript, Rust, Assembly</td>
          </tr>
          <tr>
            <td>
              <span className="es">Matemáticas</span>
              <span className="en">Mathematics</span>
            </td>
            <td>
              <span className="es">
                Álgebra lineal, análisis real y complejo, cálculo multivariable,
                matemáticas discretas, teoría de números, álgebra abstracta,
                probabilidad, estadística, ecuaciones diferenciales,
                análisis numérico y optimización matemática
              </span>
              <span className="en">
                Linear Algebra, Real and Complex Analysis, Multivariable Calculus,
                Discrete Mathematics, Number Theory, Abstract Algebra,
                Probability, Statistics, Differential Equations,
                Numerical Analysis and Mathematical Optimization
              </span>
            </td>
          </tr>
          <tr>
            <td>
              <span className="es">Computación científica</span>
              <span className="en">Scientific Computing</span>
            </td>
            <td>
              <span className="es">
                Métodos numéricos, modelado matemático, simulación computacional,
                diseño de algoritmos, complejidad computacional,
                computación cuántica, criptografía, computación paralela y HPC
              </span>
              <span className="en">
                Numerical Methods, Mathematical Modeling, Computational Simulation,
                Algorithm Design, Computational Complexity,
                Quantum Computing, Cryptography, Parallel Computing and HPC
              </span>
            </td>
          </tr>
          <tr>
            <td>AI / ML</td>
            <td>
              Machine Learning, Deep Learning, AI Research,
              Statistical Learning, Neural Networks, Predictive Modeling,
              PyTorch, TensorFlow, Scikit-learn
            </td>
          </tr>
          <tr>
            <td>
              <span className="es">Datos</span>
              <span className="en">Data</span>
            </td>
            <td>Spark, PySpark, Databricks, Hadoop, Airflow, Kafka</td>
          </tr>
          <tr>
            <td>
              <span className="es">Bases de datos</span>
              <span className="en">Databases</span>
            </td>
            <td>
              SQL Server, PostgreSQL, MySQL, MongoDB, Redis, Cosmos DB, SQLite
            </td>
          </tr>
          <tr>
            <td>Web / App</td>
            <td>.NET, Django, Flask, React, Flutter</td>
          </tr>
          <tr>
            <td>Cloud / DevOps</td>
            <td>AWS, Azure DevOps, Docker, Kubernetes, Linux, Git</td>
          </tr>
          <tr>
            <td>
              <span className="es">Herramientas científicas</span>
              <span className="en">Scientific Tools</span>
            </td>
            <td>
              NumPy, SciPy, SymPy, MATLAB, Mathematica, Jupyter, LaTeX
            </td>
          </tr>
          <tr>
            <td>
              <span className="es">Idiomas</span>
              <span className="en">Spoken Languages</span>
            </td>
            <td>
              <span className="es">
                Español (nativo), inglés (fluido), portugués (conversacional)
              </span>
              <span className="en">
                Spanish (native), English (fluent), Portuguese (conversational)
              </span>
            </td>
          </tr>
        </tbody>
      </table>

      <h2 id="links">
        <span className="es">Enlaces</span>
        <span className="en">Links</span>
      </h2>
      <table className="links">
        <tbody>
          <tr>
            <th scope="row">email</th>
            <td>
              <a href="mailto:roggergarciadiaz@gmail.com">
                roggergarciadiaz@gmail.com
              </a>
            </td>
          </tr>
          <tr>
            <th scope="row">sholar</th>
            <td>
              <a href="https://scholar.google.com/citations?user=ZTr4c2cAAAAJ&hl=en">
                Google Scholar
              </a>
            </td>
          </tr>
          <tr>
            <th scope="row">orcid</th>
            <td>
              <a href="https://orcid.org/0009-0000-6817-1250">
                0009-0000-6817-1250
              </a>
            </td>
          </tr>
          <tr>
            <th scope="row">github</th>
            <td>
              <a href="https://github.com/0xffset">github.com/0xffset</a>
            </td>
          </tr>
          <tr>
            <th scope="row">linkedin</th>
            <td>
              <a href="https://www.linkedin.com/in/0xffset/">in/0xffset</a>
            </td>
          </tr>
        </tbody>
      </table>
    </>
  );
}
