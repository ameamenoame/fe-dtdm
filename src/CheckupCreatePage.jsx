import { useState, useEffect } from "react";
import { getCheckups, getCheckup, createCheckup, updateCheckup, deleteCheckup, getCheckupSignups } from "./urls";
import { UsersList } from "./UsersPage";
import { Link, useNavigate, useNavigation, useParams } from "react-router";
import { alert_user, get_server_timestamp, get_user_ids, is_response_ok, role_can_write, to_input_date_value } from "./utils";
import { UserSearchBox } from "./UsersPage";
import { useContext } from "react";
import { getConfig } from "./urls";
import { UserContext } from "./contexts";


export const UsersListEditor = ({users=[], onDelete, onAdd}) => {
	return (
		<div class="table-responsive">
			<table class="table table-striped table-hover">
				<thead>
					<tr>
						<th scope="col">#</th>
						<th scope="col">Ten</th>
						<th scope="col">Tuoi</th>
						<th scope="col">Gioi tinh</th>
						<th scope="col">SDT</th>
						<th scope="col">Email</th>
						<th scope="col"></th>
					</tr>
				</thead>
				<tbody>
					{
						users.map((val, i) => {
							return (
								<tr key={val.id}>

									<th scope="row">{i + 1}</th>
									<td>
										<Link target="_blank" to={"/patient/" + val.id}>{val.name}</Link>
									</td>
									<td>{val.age}</td>
									<td>{val.sex}</td>
									<td>{val.phone}</td>
									<td>{val.email}</td>

									{
										onAdd !== undefined ? (
											<td>
												<button type="button" class="btn btn-primary p-1" onClick={() => onAdd(val)}>Thêm</button>
											</td>
										) : <td></td>
									}
									{
										onDelete !== undefined ? (
											<td>
												<button type="button" class="btn btn-danger p-1" onClick={() => onDelete(val.id)}>Xóa</button>
											</td>
										) : <td></td>
									}
								</tr>
							);
						})
					}
				</tbody>
			</table>
		</div>
	)
};


export const CheckupEditor = ({ addedUsers, searchedUsers, setAddedUsers, setSearchedUsers, checkupDate, setDate, callback, editMode = false }) => {
	const _addUser = (u) => {
		setAddedUsers([...addedUsers, u]);
	};

	const _removeUserFromList = (user_id) => {
		let new_arr = addedUsers.filter((val, i) => {
			return val.id !== user_id;
		});
		setAddedUsers(new_arr);
	};

	const [signups, setSignups] = useState([]);

	const [checkupMax, setCheckupMax] = useState(0);

	useEffect(() => {
		const foo = async () => {
			const res = await getConfig("CHECKUP_DAILY_MAXIMUM");
			if (is_response_ok(res)) { 
				setCheckupMax(res.data.data.value);
			} else {
				alert_user("Không thể lấy số người tối đa cho lịch hẹn");
			}
		};
		foo();
	}, []);

	const _getSignups = async (date) => {
		const res = await getCheckupSignups(date);
		if (is_response_ok(res)) {
			let users = [];
			users = res.data.data.map((val) => {
				return val.created_by;
			});
			setSignups(users);
		} else {
			alert_user("Không thể lấy danh sách đặt hẹn");
		}
	};

	const _addAll = () => {
		setAddedUsers([...addedUsers, ...signups]);
	};

	return (
		<div class="input-group flex-column mt-4">
			<h1 class="fw-bold lead">{editMode ? 'Cập nhật lịch khám' : 'Tạo lịch khám'}</h1>
			<div>
				<label for="checkup-date-input" class="form-label">Ngày khám</label>
				<input required type="date" value={checkupDate}
					tooltip=""
					onChange={({ target }) => {
						setDate(target.value);
						_getSignups(target.value);
					}}
					class="form-control" id="checkup-date-input" />
				<p class="text-muted mb-0">Chọn ngày để hiện danh sách đặt hẹn của hôm đó</p>
			</div>

			<div class="border p-3 my-4 d-flex flex-column">
				<p class="fw-bold lead">Bệnh nhân đặt hẹn</p>
				<UsersListEditor users={signups} onAdd={_addUser}></UsersListEditor>
				<button class="btn btn-primary align-self-end" onClick={_addAll}>Thêm tất cả</button>
			</div>

			<div class="border p-3 my-4">
				<p class="fw-bold lead">Bệnh nhân khám</p>

				<div class="mb-3">
					<p class="form-label">Thêm bệnh nhân khám (Tối đa {checkupMax} người)</p>
					<UserSearchBox setSearchedUsers={setSearchedUsers} searchedUsers={searchedUsers} onAddUserCallback={_addUser}></UserSearchBox>
				</div>

				<hr></hr>

				<UsersListEditor users={addedUsers} onDelete={_removeUserFromList}></UsersListEditor>
			</div>

			<div class="mt-1 text-end">
				<button type="submit" class="btn btn-primary" onClick={callback}>Lưu lịch khám</button>
			</div>
		</div>
	);
}


const CreateCheckupTab = () => {
	const [addedUsers, setAddedUsers] = useState([]);
	const [searchedUsers, setSearchedUsers] = useState([]);
	const [checkupDate, setDate] = useState('');

	const { user } = useContext(UserContext);

	const navigate = useNavigate();

	const _createCheckupList = async () => {
		if (addedUsers.length === 0) {
			alert("Chua them benh nhan vao danh sach");
			return;
		}
		const user_ids = addedUsers.map((val, i) => val.id);
		const timestamp = get_server_timestamp(checkupDate);
		await createCheckup(timestamp, user_ids, user.id);
		alert_user("Thanh cong");
		navigate("/checkup/list")
	};

	return <CheckupEditor
		addedUsers={addedUsers}
		searchedUsers={searchedUsers}
		checkupDate={checkupDate}
		setAddedUsers={setAddedUsers}
		setSearchedUsers={setSearchedUsers}
		setDate={setDate}
		callback={_createCheckupList}
	></CheckupEditor>
}

const CheckupCreatePage = () => {
	return (
		<div class="page-panel p-5 mt-3">
			<CreateCheckupTab></CreateCheckupTab>
		</div>
	)
};

export default CheckupCreatePage;