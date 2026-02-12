import LoginInput from "../components/LoginInput";
import { useState, useContext } from "react";
import { login } from "../utils/network-data";
import LocaleContext from "../context/LocaleContext";

const LoginPage = ({ onLogin }) => {
    const { locale } = useContext(LocaleContext);

    const [formLogin, setFormLogin] = useState({
        email: '',
        password: '',
    });

    const changeFormhandler = (event) => {
        setFormLogin({
            ...formLogin,
            [event.target.id]: event.target.value,
        });
    }

    async function loginHandler(event) {
        event.preventDefault();

        const { email, password } = formLogin;

        if (!email || !password) {
            alert("Semua field harus diisi!");
            return;
        }

        const { error, data } = await login({ email, password });

        if (error) return alert("Login gagal!");
        onLogin({ accessToken: data.accessToken });

        console.log("Data login:", data);
        console.log("Error login:", error);
    }

    return (
        <LoginInput locale={locale} form={formLogin} onFormChange={changeFormhandler} onLoginHandler={loginHandler} />
    )
}

export default LoginPage;