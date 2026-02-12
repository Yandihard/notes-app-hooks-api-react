import { useState, useContext } from "react";
import { useNavigate  } from 'react-router-dom';
import RegisterInput from "../components/RegisterInput";
import { register } from "../utils/network-data";
import LocaleContext from "../context/LocaleContext";

const RegisterPage = () => {
    const { locale } = useContext(LocaleContext);
    const navigate = useNavigate();
    const [formRegister, setFormRegister] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    const changeFormhandler = (event) => {
        setFormRegister({
            ...formRegister,
            [event.target.id]: event.target.value,
        });
    }

    async function registerHandler(event) {
        event.preventDefault();

        const { name, email, password, confirmPassword } = formRegister;

        if (!name || !email || !password || !confirmPassword) {
            alert("Semua field harus diisi!");
            return;
        }

        if (password.length < 6) {
            alert("Password harus memiliki minimal 6 karakter!");
            return;
        }

        if (password !== confirmPassword) {
            alert("Password dan Confirm Password tidak sesuai!");
            return;
        }
        
        const result = await register({ name, email, password });
        if (result.error) {
            return;
        }
        console.log("Data register:", formRegister);
        navigate('/');
    }

  return (
	<RegisterInput locale={locale} form={formRegister} onFormChange={changeFormhandler} onRegister={registerHandler} />
  )
}

export default RegisterPage;