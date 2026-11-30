
import { useNavigate } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";

import Header from "../components/Header";
import "../styles/perfil.css";

export default function Perfil() {
    const navigate = useNavigate();

    const cliente = JSON.parse(localStorage.getItem("cliente")) || {};

    function formatarPreco(valor) {
        return Number(valor || 0).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
        });
    }

    function sairDaConta() {
        localStorage.removeItem("cliente");
        navigate("/");
    }

    return (
        <div className="perfil-page">

            <Header />

            <main className="perfil-container">

                <section className="perfil-card">

                    {/* Botão voltar para a página inicial */}
                    <button
                        type="button"
                        className="perfil-voltar"
                        onClick={() => navigate("/")}
                        title="Voltar para o início"
                    >
                        <IoArrowBack />
                    </button>

                    {/* Cabeçalho do perfil */}
                    <div className="perfil-topo">

                        <div className="perfil-avatar">
                            {cliente.nome
                                ? cliente.nome.charAt(0).toUpperCase()
                                : "C"}
                        </div>

                        <h1>Minha Conta</h1>

                        <p>Bem-vindo ao Bar da Amizade!</p>

                    </div>

                    {/* Dados do cliente */}
                    <div className="perfil-dados">

                        <h2>Meus dados</h2>

                        <div className="perfil-campo">
                            <strong>Nome</strong>
                            <span>{cliente.nome || "Não informado"}</span>
                        </div>

                        <div className="perfil-campo">
                            <strong>E-mail</strong>
                            <span>{cliente.email || "Não informado"}</span>
                        </div>

                        <div className="perfil-campo">
                            <strong>Telefone</strong>
                            <span>{cliente.telefone || "Não informado"}</span>
                        </div>

                        <div className="perfil-campo">
                            <strong>CPF</strong>
                            <span>{cliente.cpf || "Não informado"}</span>
                        </div>

                        <div className="perfil-campo">
                            <strong>Endereço</strong>
                            <span>{cliente.endereco || "Não informado"}</span>
                        </div>

                    </div>

                    {/* Saldo da conta */}
                    <div className="perfil-saldo">

                        <h2>Saldo da conta</h2>

                        <strong>
                            {formatarPreco(cliente.saldo)}
                        </strong>

                    </div>

                    {/* Botões de ação */}
                    <div className="perfil-acoes">

                        <button
                            type="button"
                            className="perfil-botao-menu"
                            onClick={() => navigate("/menu")}
                        >
                            Fazer pedido
                        </button>

                        <button
                            type="button"
                            className="perfil-botao-sair"
                            onClick={sairDaConta}
                        >
                            Sair da conta
                        </button>

                    </div>

                </section>

            </main>

        </div>
    );
}
