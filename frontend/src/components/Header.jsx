
import { FaCartPlus } from "react-icons/fa6";
import { LuBeer } from "react-icons/lu";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/header.css";

export default function Header() {
    const navigate = useNavigate();
    const location = useLocation();

    const [cliente, setCliente] = useState(() => {
        return JSON.parse(localStorage.getItem("cliente")) || null;
    });

    // Atualiza o estado quando a página muda
    useEffect(() => {
        const clienteSalvo = localStorage.getItem("cliente");

        setCliente(clienteSalvo ? JSON.parse(clienteSalvo) : null);
    }, [location.pathname]);

    function abrirMinhaConta() {
        if (cliente) {
            navigate("/perfil");
        } else {
            navigate("/login");
        }
    }

    return (
        <header>
            <LuBeer className="beer-icon" />

            <h1>
                BAR DA <span>AMIZADE</span>
            </h1>

            <div className="header-buttons">

                <button
                    className="header-button"
                    onClick={() => navigate("/menu")}
                >
                    Comidas
                </button>

                <button
                    className="header-button"
                    onClick={abrirMinhaConta}
                >
                    {cliente ? "Meu Perfil" : "Minha Conta"}
                </button>

                <button
                    className="header-button"
                    onClick={() => navigate("/carrinho")}
                >
                    <FaCartPlus /> Carrinho
                </button>

            </div>
        </header>
    );
}
