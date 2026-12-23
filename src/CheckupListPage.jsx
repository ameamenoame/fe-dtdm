import { useState, useEffect } from "react";
import { getCheckups, getCheckup, createCheckup, updateCheckup, deleteCheckup, getConfig } from "./urls";
import { UsersList } from "./UsersPage";
import { Link, useNavigate, useParams } from "react-router";
import { alert_user, get_server_timestamp, get_user_ids, is_response_ok, role_can_write, to_input_date_value } from "./utils";
import { UserSearchBox } from "./UsersPage";
import { useContext } from "react";
import { UserContext } from "./contexts";

export const CheckupList = ({ id }) => {
	const [users, setUsers] = useState([]);

	const [date, setDate] = useState('');

	const [createdBy, setBy] = useState('');

	useEffect(() => {
		const _checkups = async () => {
			const data = await getCheckup(id);
			setUsers(data.data.users_added);
			setDate(to_input_date_value(data.data.date));
			setBy(data.data.created_by.name);
		}
		_checkups();
	}, []);

	return (
		<div class="border p-5 mb-3">
			<h1 class="fw-bold lead text-center">
				<Link to={"/checkup/" + id}>
					DANH SÁCH KHÁM BỆNH {id}
				</Link>
			</h1>
			<p>Ngày khám: {date}</p>
			<p>Tạo bởi: {createdBy}</p>
			<p>Số lượng người: {users.length}</p>
			<UsersList users={users}></UsersList>
		</div>
	);
}

export const UserCheckupList = ({id}) => {
	const [lists, setLists] =useState([]);
	useEffect(() => {
		const foo = async () => {
			const res = await getCheckups();
			setLists(res.data.data);

		};
		foo();
	}, []);

	return (
		<div class="page-panel mt-3 p-5">
			<div class="d-flex flex-column">
				{lists.map((val, i) => {
					return (
						<CheckupList key={val.id} id={val.id}></CheckupList>
					);
				})}
			</div>
		</div>
	);
}

const CheckupListPage = () => {
	const [lists, setLists] =useState([]);
	useEffect(() => {
		const foo = async () => {
			const res = await getCheckups();
			setLists(res.data.data);

		};
		foo();
	}, []);

	return (
		<div class="page-panel mt-3 p-5">
			<div class="d-flex flex-column">
				{lists.map((val, i) => {
					return (
						<CheckupList key={val.id} id={val.id}></CheckupList>
					);
				})}
			</div>
		</div>
	);
};


export default CheckupListPage;
