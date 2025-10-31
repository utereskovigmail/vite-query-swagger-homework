import './App.css'
// import {useGetCategoriesQuery} from "./services/apiCategory.ts";
import {useRegisterUserMutation} from "./services/CreateUser.tsx";
import {useState} from "react";
import axios from 'axios';

function App() {

    // const {data: categories, isLoading, isError } = useGetCategoriesQuery();
    const [registerUser, { data, isLoading, error }] = useRegisterUserMutation();
    const [visible, setVisible] = useState<boolean>(false);
    const [response, setResponse] = useState<resp | null>(null);

    console.log("categories list", data);
    console.log("categories loading", isLoading);
    console.log("categories isError", error);



    const [formData, setFormData] = useState({
        firstName: '',
        secondName: '',
        photo: '',
        phone: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    type resp = {
        id: number;
        email: string;
        phone: string;
        firstName: string;
        secondName: string;
        photo: string;
    }

    type token = {
        token: string;
    }
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response: token = await registerUser(formData).unwrap();
            console.log('✅ Реєстрація успішна:', response.token);
            alert(response.token);
            alert('Користувача створено!');
            localStorage.setItem('token', response.token as string);

            axios.get('https://lohika.itstep.click/api/Account/profile', {
                headers: {
                    'Authorization': 'Bearer ' + localStorage.getItem('token'),
                    'Content-Type': 'application/json'
                }
            })
                .then(response => {console.log(response.data);
                   setVisible(true);
                   setResponse(response.data);
                })
                .catch(error => {
                    console.error('Помилка:', error);
                });
        } catch (err) {
            console.error('❌ Помилка при реєстрації:', err);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, files } = e.target;

        // Якщо це звичайний текст/email/password
        if (type !== 'file') {
            setFormData({ ...formData, [name]: value });
            return;
        }

        // Якщо користувач вибрав файл
        if (files && files.length > 0) {
            const file = files[0];
            const reader = new FileReader();

            reader.onloadend = () => {
                // Результат — це base64-код картинки
                setFormData((prev) => ({
                    ...prev,
                    photo: reader.result as string,
                }));
            };

            reader.readAsDataURL(file);
        }
    };

  return (
    <>
        <form onSubmit={handleSubmit} className={"w-96 my-16 mx-auto border border-gray-200 rounded rounded-xl p-4 flex flex-col items-center gap-4"}>

            <input name="firstName" placeholder="Ім’я" onChange={handleChange} className={"w-full mx-2 border border-gray-200 rounded rounded-xl p-2"} />
            <input name="secondName" placeholder="Прізвище" onChange={handleChange} className={"w-full mx-2 border border-gray-200 rounded rounded-xl p-2"} />
            <input name="email" type="email" placeholder="Email" onChange={handleChange} className={"w-full mx-2 border border-gray-200 rounded rounded-xl p-2"} />
            <input name="phone" type="phone" placeholder="Телефон" onChange={handleChange} className={"w-full mx-2 border border-gray-200 rounded rounded-xl p-2"} />
            <input type="file" accept="image/*" onChange={handleChange} className={"w-full mx-2 border border-gray-200 rounded rounded-xl p-2"} />
            <input name="password" type="password" placeholder="Пароль" onChange={handleChange} className={"w-full mx-2 border border-gray-200 rounded rounded-xl p-2"} />
            <input
                name="confirmPassword"
                type="password"
                placeholder="Підтвердити пароль"
                onChange={handleChange}
                className={"w-full mx-2 border border-gray-200 rounded rounded-xl p-2"}
            />
            <button type="submit" disabled={isLoading} className={"bg-blue-500 px-6 py-4 rounded rounded-xl text-white hover:bg-blue-600"}>
                {isLoading ? 'Реєстрація...' : 'Зареєструватися'}
            </button>

            {error && <p style={{ color: 'red' }}>Помилка: {(error).data?.message}</p>}
        </form>

        {
            visible && response !== null &&
         <div className={"my-16 w-96 p-4 h-auto rounded rounded-xl border border-gray-200 mx-auto"}>
             <p>id - {response.id}</p>
             <p>email - {response.email}</p>
             <p>phone - {response.phone}</p>
             <p>first name - {response.firstName}</p>
             <p>last name - {response.secondName}</p>
             <div className={"mx-auto w-36 h-auto"}>
                 <img className={"w-full h-auto object-cover"} src={`https://lohika.itstep.click/images/200_${response.photo}`} alt=""/>
             </div>
         </div>
        }
    </>
  )
}

export default App
