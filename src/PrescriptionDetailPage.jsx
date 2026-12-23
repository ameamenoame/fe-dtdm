import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { useContext } from "react";
import { UserContext } from "./contexts";
import { deletePrescription, getPrescription, updatePrescription } from "./urls";
import { alert_user, is_response_ok, role_can_write, server_timestamp_to_date } from "./utils";
import DateText from "./DateText";
import { Link } from "react-router";
import { UserSearchBox } from "./UsersPage";
import { MedsListSearchBox } from "./Meds";
import { MedsList } from "./Meds";
import UserLink from "./UserLink";

const PrescriptionEditor = ({pres, editMode}) => {
	useEffect(() =>{
		setAddedUser(pres.prescribed_to);
		setAssessment(pres.assessment);
		setSymptoms(pres.symptoms);
		setDate(server_timestamp_to_date(pres.date));
		setAddedMeds(pres.meds || []);
		setEditable(editMode);
	}, [pres, editMode])

	const [editable, setEditable] = useState(editMode);

	const [searchedUsers, setSearchedUsers] = useState([]);
	const [addedUser, setAddedUser] = useState(pres.prescribed_to);
	const _addUser = (u) => {
		setAddedUser(u);
		setSearchedUsers([]);
	};

	const [addedMeds, setAddedMeds] = useState(pres.meds || []);

	const _addMed = (med, amount) => { 
		med.amount = amount;
		setAddedMeds([...addedMeds, med]);
	}

	const _getTotalPrice = () => {
		let total = 0;
		addedMeds.forEach((val) => {
			total += val.price * val.amount;
		});
		return total;
	}

	const [assessment, setAssessment] = useState(pres.assessment || '');
	const [symptoms, setSymptoms] = useState(pres.symptoms || '');

	const [date, setDate] = useState(pres ? server_timestamp_to_date(pres.date) : null);

	const navigate = useNavigate();

	const _onSave = async () => {
		if (!addedUser || !addedMeds) return;
		const medData = addedMeds.map((val, i) => {
			return [val.id, val.amount];
		});
		console.log("update final meds data");
		console.log(medData);

		const res = await updatePrescription(
			pres.id,
			addedUser.id,
			assessment,
			symptoms,
			medData
		);
		if (is_response_ok(res)) {
			alert_user("Cap nhat don thuoc thanh cong");
			navigate("/prescriptions");
		} else {
			alert_user("Cap nhat don thuoc khong thanh cong");
		}
	}

	return (
		<div class="w-100 border p-5 pt-2 justify-content-center d-flex flex-column align-items-center">
			<h1 class="fw-bold lead">Phiếu khám bệnh</h1>
			<hr class="w-50"></hr>
			<div class="w-100">
				<div class="d-flex flex-row">
					<p class="me-3"> Ngày khám: </p>
					<DateText date={date}></DateText>
				</div>
				<div class="d-flex flex-row row gx-3">
					<div class="col-6">
						<div class="d-flex flex-row">
							<label for="user-search-box" class="form-label me-2">Bệnh nhân:</label>
							{/* <Link target="_blank" to={addedUser ? "/patient/" + addedUser.id : ""} class="ms-2">{addedUser ? addedUser.name : ''}</Link> */}
							<UserLink name={addedUser ? addedUser.name : ''} id={addedUser ? addedUser.id : ''}></UserLink>
						</div>
						{
							editable ? (<UserSearchBox setSearchedUsers={setSearchedUsers} searchedUsers={searchedUsers} onAddUserCallback={_addUser} btnText={"Chọn"}/>) : <></>
						}
					</div>
				</div>
				<div class="d-flex flex-row row gx-3">
					<div class="col-6">
						<label for="symptom-input" class="form-label">Triệu chứng</label>
						<input value={symptoms} id="symptom-input" type="text" disabled={!editable ? "disabled" :""} class="form-control" 
						onChange={({target}) => setSymptoms(target.value)}
						/>
					</div>
					<div class="col-6">
						<label for="pres-input" class="form-label">Dự đoán</label>
						<input id="pres-input" type="text" class="form-control" 
						disabled={!editable ? "disabled" : ""}
						value={assessment}
						onChange={({target}) => setAssessment(target.value)}
						/>
					</div>
				</div>
			</div>
			<hr class="w-100"></hr>

			{
				editable ? <MedsListSearchBox addCallback={_addMed} ></MedsListSearchBox> : <></>
			}

			<MedsList meds={addedMeds} editable={editable} setMeds={setAddedMeds} showAmounts/>

			<p class="d-flex flex-row align-self-end">Tổng giá: {_getTotalPrice()}d</p>

			{
				editable ? (
					<button type="button" class="btn btn-primary align-self-end" onClick={_onSave} >
						Lưu đơn thuốc
					</button>
				) : <></>
			}
		</div>
	);
}

const PrescriptionDetailPage = () => {
	const params = useParams();

	const id = params.id;

	const [pres, setPres] = useState({});

	useEffect(() => {
		const _getPres = async () => {
			try {
				const res = await getPrescription(id);
				console.log("res");
				console.log(res.data);
				if (is_response_ok(res)) {
					console.table(res.data.data);
					setPres(res.data.data);
				} else {
					alert_user("Khong the lay du lieu don thuoc");
				}
			} catch(e) {
				alert_user("Khong the lay du lieu don thuoc");
			}
		};
		_getPres();
	}, []);

	const {role} = useContext(UserContext);

	const [editMode, setEditMode] = useState(false);

	const navigate = useNavigate();

	const onDelete = async () => {
		const res = await deletePrescription(id);
		if (is_response_ok(res)) {
			alert_user("Xoa thanh cong");
			navigate("/prescriptions");
		} else {
			alert_user("Xoa khong thanh cong");
		}
	};

	return (
		<div class="page-panel mt-2 p-5">
			<h1 class="fw-bold lead">Phieu kham benh {id}</h1>
			{
				role_can_write(role) ? (
					<>
						<div class="w-100 text-end">
							<button type="button" class="btn-primary btn" onClick={() => setEditMode(!editMode)} >Sửa</button>
							<button type="button" class="btn-danger btn ms-3" onClick={onDelete}>Xoá</button>
						</div>
						<hr></hr>
					</>
				) : <></>
			}
			<PrescriptionEditor pres={pres} editMode={editMode}></PrescriptionEditor>
		</div>
	);
};

export default PrescriptionDetailPage;