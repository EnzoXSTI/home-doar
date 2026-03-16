import {Link} from "react-router-dom";
import css from "./Botao.module.css";

export default function Botao({ pagina, texto }) {
    return (
        <Link to={pagina}>
            <button className={css.button}>{texto}</button>
        </Link>
    )
}
