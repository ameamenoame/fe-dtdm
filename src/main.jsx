import { Link } from 'react-router';
import {
    BrowserRouter as Router,
    Routes,
    Route,
} from "react-router-dom";
import { createRoot } from 'react-dom/client'
import UsersPage from './UsersPage.jsx';
import Homepage from './homepage.jsx';
import {CheckupListDetail, CheckupPage} from './CheckupPage.jsx';
import LoginPage from './Login.jsx';
import {UserContext} from "./contexts.jsx";
import {useState, useEffect} from 'react';
import { getUserFromLocalStorage } from './Login.jsx';
import { setAccessToken, getUserDetail } from './urls.jsx';
import Profile from './Profile.jsx';
import MedsPage from './Meds.jsx';
import PrescriptionPage from './Prescription.jsx';
import PrescriptionListPage from './PrescriptionListPage.jsx';
import PrescriptionDetailPage from './PrescriptionDetailPage.jsx';
import UserDetailPage from './UserDetailPage.jsx';
import { is_response_ok, role_can_view, role_can_write, alert_user } from './utils.jsx';
import RegisterPage from './RegisterPage.jsx';
import CheckupRegisterPage from './CheckupRegister.jsx';
import CheckupListPage from './CheckupListPage.jsx';
import CheckupCreatePage from './CheckupCreatePage.jsx';
import BillCreatePage from './BillCreatePage.jsx';
import BillListPage from './BillListPage.jsx';
import BillDetailPage from './BillDetailPage.jsx';
import ConfigPage from './ConfigPage.jsx';
import RevenueReportsPage from './RevenueReportsPage.jsx';
import MedsReportPage from './MedsReportsPage.jsx';
import MedsDetailPage from './MedsDetailPage.jsx';
import MedsCreatePage from './MedsCreatePage.jsx';
import UnitCreatePage from './UnitCreatePage.jsx';

const RoutesMapping = () => {
    const [user, setUser] = useState({
        username: '',
        access_token: null,
        id: null,
        name: '',
        // refresh:null
    });

    const [isLoggedIn, setLoggedIn] = useState(false);

    const [role, setRole] = useState(0);

    useEffect(() => {
        const foo = async () => {
            const userdata = getUserFromLocalStorage();
            if (userdata !== null) {
                setUser(userdata);
                setLoggedIn(true);
                setAccessToken(userdata.access_token);
                
                // update from user data
                const res = await getUserDetail(userdata.id);
                if (is_response_ok(res)) {
                    const obj = userdata;
                    obj.name = res.data.data.name;
                    setUser(obj);
                    setRole(res.data.data.role);
                } else {
                    alert_user("could not get own user data");
                }
            }
        }
        foo();
    }, []);

    const getLoginLinks = () => {
        if (!isLoggedIn) {
            return (
                <>
                    <li class="nav-item ms-auto">
                        <Link class="nav-link" to="/login">Đăng nhập</Link>
                    </li>
                    <li class="nav-item">
                        <Link class="nav-link" to="/register">Đăng ký</Link>
                    </li>
                </>
            );
        } else {
            return (
                <li class="nav-item ms-auto">
                    <Link class="nav-link" to="/profile">{user.name}</Link>
                </li>
            );
        }
    }

    const getPageLinks = () => {
        if (!isLoggedIn) {
            return (
                <li class="nav-item">
                    <Link class="nav-link" to="/">Trang chủ</Link>
                </li>
            );
        } else {
            return (
                <>
                    <li class="nav-item">
                        <Link class="nav-link" to="/">Trang chủ</Link>
                    </li>

                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            Lịch khám
                        </a>
                        <ul class="dropdown-menu">
                            <li>
                                <Link class="dropdown-item" to="/checkup/list">Xem lịch khám</Link>
                            </li>
                            {
                                role_can_write(role) ? (
                                    <li>
                                        <Link class="dropdown-item" to="/checkup/create">Tạo lịch khám</Link>
                                    </li>
                                ) : <></>
                            }
                            <li>
                                <Link class="dropdown-item" to="/checkup/register">Đăng ký lịch khám</Link>
                            </li>
                        </ul>
                    </li>

                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            Phiếu khám
                        </a>
                        <ul class="dropdown-menu">
                            <li>
                                <Link class="dropdown-item" to="/prescriptions">Danh sách phiếu khám</Link>
                            </li>

                            {
                                role_can_write(role) ? (
                                    <li>
                                        <Link class="dropdown-item" to="/prescription/create">Tạo phiếu khám</Link>
                                    </li>
                                ) : <></>
                            }
                        </ul>
                    </li>

                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            Hóa đơn
                        </a>
                        <ul class="dropdown-menu">
                            <li>
                                <Link class="dropdown-item" to="/bill/list">Danh sách</Link>
                            </li>
                            {
                                role_can_write(role) ? (
                                    <li>
                                        <Link class="dropdown-item" to="/bill/create">Tạo</Link>
                                    </li>
                                ) : <></>
                            }
                        </ul>
                    </li>
                    {
                        role_can_view(role) ? (
                            <>
                                <li class="nav-item">
                                    <Link class="nav-link" to="/patients">Bệnh nhân</Link>
                                </li>
                                <li class="nav-item dropdown">
                                    <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        Thuốc
                                    </a>
                                    <ul class="dropdown-menu">
                                        <li>
                                            <Link class="dropdown-item" to="/meds">Danh sách</Link>
                                        </li>
                                        {
                                            role_can_write(role) ? (
                                                <>
                                                <li>
                                                    <Link class="dropdown-item" to="/meds/create">Tạo mới thuốc</Link>
                                                </li>
                                                <li>
                                                    <Link class="dropdown-item" to="/meds/unit/create">Tạo mới đơn vị</Link>
                                                </li>
                                                </>
                                            ) : <></>
                                        }
                                    </ul>
                                </li>
                            </>
                        ) : <></>
                    }

                    {
                        role_can_write(role) ? (
                            <>
                                <li class="nav-item dropdown">
                                    <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        Báo cáo
                                    </a>
                                    <ul class="dropdown-menu">
                                        <li>
                                            <Link class="dropdown-item" to="/reports/revenue">Doanh thu</Link>
                                        </li>
                                        <li>
                                            <Link class="dropdown-item" to="/reports/meds">Thuốc</Link>
                                        </li>
                                    </ul>
                                </li>
                                <li class="nav-item">
                                    <Link class="nav-link" to="/config">Quản trị</Link>
                                </li>
                            </>
                        ) : <></>
                    }
                </>
            )
        }
    }

    return (<Router>
        <UserContext.Provider value={{ user, setUser, isLoggedIn, setLoggedIn, setRole, role }}>
            <div id="background"></div>
            <nav class="navbar navbar-expand-lg navbar-dark bg-dark w-100 fixed-top">
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo02" aria-controls="navbarTogglerDemo02" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="navbar-collapse collapse" id="navbarTogglerDemo02">
                    <ul class="navbar-nav w-100">
                        {getPageLinks()}
                        {getLoginLinks()}
                    </ul>
                </div>
            </nav>
            <div class="container d-flex justify-content-center align-items-center pt-5">
                <div class="app w-100 p-3">
                    <Routes >
                        <Route path="/" element={<Homepage />} />
                        <Route path="/checkup" element={<CheckupPage />} />
                        <Route path="/checkup/register" element={<CheckupRegisterPage />} />
                        <Route path="/checkup/list" element={<CheckupListPage />} />
                        <Route path="/checkup/create" element={<CheckupCreatePage />} />
                        <Route path="/checkup/:id" element={<CheckupListDetail />} />
                        <Route path="/patients" element={<UsersPage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/meds" element={<MedsPage />} />
                        <Route path="/meds/create" element={<MedsCreatePage />} />
                        <Route path="/meds/:id" element={<MedsDetailPage />} />
                        <Route path="/meds/unit/create" element={<UnitCreatePage />} />
                        <Route path="/prescription/create" element={<PrescriptionPage />} />
                        <Route path="/prescriptions" element={<PrescriptionListPage />} />
                        <Route path="/prescription/:id" element={<PrescriptionDetailPage />} />
                        <Route path="/user/:id" element={<UserDetailPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route path="/bill/create" element={<BillCreatePage />} />
                        <Route path="/bill/list" element={<BillListPage />} />
                        <Route path="/bill/:id" element={<BillDetailPage />} />
                        <Route path="/reports/revenue" element={<RevenueReportsPage />} />
                        <Route path="/reports/meds" element={<MedsReportPage />} />
                        <Route path="/config" element={<ConfigPage />} />
                    </Routes>
                </div>
            </div>
        </UserContext.Provider>
    </Router>);
}

createRoot(document.getElementById('root')).render(
    <RoutesMapping></RoutesMapping>
);
