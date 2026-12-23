import { useState } from 'react';
import { login, registerUser, setAccessToken } from './urls';
import { useContext } from 'react';
import { useNavigate } from 'react-router';
import { UserContext } from './contexts';
import { alert_user, is_response_ok } from './utils';

const RegisterPage = () => {
    const [username, setUsername] = useState('');
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [birthDate, setBirthDate] = useState('');
    const [gender, setGender] = useState('');

    const [password, setPassword] = useState('');
    const [passwordSecond, setPasswordSecond] = useState('');

    // const { setUser, setLoggedIn, setRole } = useContext(UserContext);
    const navigate = useNavigate();

    const onRegister = async () => {
        if (password != passwordSecond) {
            alert_user("Mat khau khong trung nhau.");
            return;
        }
        const res = await registerUser(fullName,username, password, birthDate, email, gender, phone)
        if (is_response_ok(res)) {
            alert_user("Dang ky thanh cong");
            navigate("/login");
        } else {
            alert_user("Dang ky khong thanh cong");
        }
    };

    return (
        <div class="w-25 container mt-5 page-panel">
            <h1 class="lead fw-bold">Dang ky</h1>
            <form class="input-group d-flex flex-column w-100" onSubmit={(e) => {
                e.preventDefault();
                onRegister();
            }} >
                <label for="username-input" class="form-label">Username</label>
                <input required id="username-input" type="text" class="form-control w-100" placeholder="Username"
                    pattern='[A-Za-z0-9_]{3,10}'
                    minLength={3}
                    maxLength={10}
                    name="username"
                    value={username}
                    onChange={
                        ({ target }) => setUsername(target.value)
                    }
                />

                <label for="name-input" class="form-label">Full name</label>
                <input required id="name-input" type="text" class="form-control w-100" placeholder="Full name"
                    name="fullname"
                    value={fullName}
                    minLength={1}
                    maxLength={100}
                    onChange={
                        ({ target }) => setFullName(target.value)
                    }
                />

                <label for="password-input" class="form-label">Password</label>
                <input required id="password-input" type="password" class="form-control w-100" placeholder="パスワード"
                    name="password"
                    minLength={5}
                    maxLength={20}
                    value={password}
                    onChange={
                        ({ target }) => setPassword(target.value)
                    }
                />

                <label for="second-password-input" class="form-label">Password again</label>
                <input required id="second-password-input" type="password" class="form-control w-100" placeholder="パスワード"
                    name="password-second"
                    minLength={5}
                    max_length={20}
                    value={passwordSecond}
                    onChange={
                        ({ target }) => setPasswordSecond(target.value)
                    }
                />

                <label class="form-label">Gioi tinh</label>
                <div onChange={({target}) => setGender(target.value)}>
                    <div class="form-check">
                        <input value="nam" required class="form-check-input" type="radio" name="gender" id="radioDefault1" />
                        <label class="form-check-label" for="radioDefault1">
                            Nam
                        </label>
                    </div>
                    <div class="form-check">
                        <input value="nu" class="form-check-input" type="radio" name="gender" id="radioDefault2" />
                        <label class="form-check-label" for="radioDefault2">
                            Nu
                        </label>
                    </div>
                    <div class="form-check">
                        <input value="khac" class="form-check-input" type="radio" name="gender" id="radioDefault3" />
                        <label class="form-check-label" for="radioDefault2">
                            Khac
                        </label>
                    </div>
                </div>

                <label for="email-input" class="form-label">Email</label>
                <input required id="email-input" type="text" class="form-control w-100" placeholder="Email"
                    name="email"
                    value={email}
                    onChange={
                        ({ target }) => setEmail(target.value)
                    }
                />

                <label for="phone-input" class="form-label">So dien thoai</label>
                <input required id="phone-input" type="text" class="form-control w-100" placeholder="SDT"
                    name="phone"
                    minLength={3}
                    maxLength={20}
                    value={phone}
                    onChange={
                        ({ target }) => setPhone(target.value)
                    }
                />

                <label for="birthdate-input" class="form-label">Ngay sinh</label>
                <input required id="birthdate-input" type="date" class="form-control w-100" 
                    name="birthdate"
                    value={birthDate}
                    onChange={
                        ({ target }) => setBirthDate(target.value)
                    }
                />

                <button type="submit" class="btn btn-primary mt-3 w-100" >Đăng ky</button>
            </form>
        </div>
    )
}

export default RegisterPage;
