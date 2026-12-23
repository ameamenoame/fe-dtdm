import { UserSearchBox } from "./UsersPage";
import {useState, useEffect} from 'react';
import DateText from "./DateText";
import { MedsList, MedsListSearchBox } from "./Meds";
import { createPrescription } from "./urls";
import { Link, useNavigate } from "react-router";
import { get_server_timestamp, is_response_ok, alert_user, get_money_text } from "./utils";
import UserLink from "./UserLink";

const PrescriptionCreator = () => {
	const [searchedUsers, setSearchedUsers] = useState([]);
	const [addedUser, setAddedUser] = useState(null);
	const _addUser = (u) => {
		setAddedUser(u);
		setSearchedUsers([]);
	};

	const [addedMeds, setAddedMeds] = useState([]);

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

	const [assessment, setAssessment] = useState('');
	const [symptoms, setSymptoms] = useState('');

	const [date, setDate] = useState(new Date());

	const navigate  =useNavigate();

	const _createPrescription = async () => {
		if (!addedUser || !addedMeds) return;
		const medData = addedMeds.map((val, i) => {
			return [val.id, val.amount];
		});
		console.log("final meds data");
		console.log(medData);

		const res = await createPrescription(
			addedUser.id,
			assessment,
			symptoms,
			get_server_timestamp(date),
			medData
		);
		if (is_response_ok(res)) {
			alert_user("Tao don thuoc thanh cong");
			navigate("/prescriptions");
		} else {
			alert_user("Tao don thuoc khong thanh cong");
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
							<UserLink id={addedUser ? addedUser.id:''} name={addedUser?addedUser.name:''} openInNewTab={true}/>
						</div>
						<UserSearchBox setSearchedUsers={setSearchedUsers} searchedUsers={searchedUsers} onAddUserCallback={_addUser} btnText={"Chọn"}/>
					</div>
				</div>
				<div class="d-flex flex-row row gx-3">
					<div class="col-6">
						<label for="symptom-input" class="form-label">Triệu chứng</label>
						<input value={symptoms} id="symptom-input" type="text" class="form-control" 
						maxLength={200}
						onChange={({target}) => setSymptoms(target.value)}
						/>
					</div>
					<div class="col-6">
						<label for="pres-input" class="form-label">Dự đoán</label>
						<input id="pres-input" type="text" class="form-control" 
						maxLength={200}
						value={assessment}
						onChange={({target}) => setAssessment(target.value)}
						/>
					</div>
				</div>
			</div>
			<hr class="w-100"></hr>

			<MedsListSearchBox addCallback={_addMed}></MedsListSearchBox>

			<MedsList meds={addedMeds} showAmounts/>

			<p class="d-flex flex-row align-self-end">Tổng giá: {get_money_text(_getTotalPrice())}</p>

			<button type="button" class="btn btn-primary align-self-end" onClick={_createPrescription}>
				Tạo đơn thuốc
			</button>
		</div>
	);
};

export const PrescriptionListItem = ({date, symptoms, assessment, prescribed_by, prescribed_to, total, id}) => {
	return (
		<div class="">
			pres list item
		</div>
	)
}

const PrescriptionPage = () => {
	return (
		<div class="page-panel mt-3 p-5">
			<h1 class="fw-bold lead">Tạo đơn thuốc</h1>
			<hr></hr>
			<PrescriptionCreator></PrescriptionCreator>
		</div>
	)
};

export default PrescriptionPage;
