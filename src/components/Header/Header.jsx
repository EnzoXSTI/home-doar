import css from "./Header.module.css";
export default function Header() {
    return (
        <header className={css.header}>
            <img src="/logo.png" className={css.logo}/>

            <nav className={css.nav}>
                <a href="/" className={css.link}>Home</a>
                <a href="/" className={css.link}>Benefícios</a>
                <a href="/" className={css.link}>Junte-se a nós</a>
                <a href="/" className={css.link}>ONGs e projetos</a>
            </nav>

            <div className={css.divbotoes}>

                <button className={css.cadastro}>
                    Cadastro
                </button>

                <button className={css.login}>
                    Login
                </button>

            </div>


        </header>

    )
}