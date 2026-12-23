import { useState, useEffect } from "react";
import { alert_user, get_money_text, is_response_ok } from "./utils";
import { UserSearchBox } from "./UsersPage";
import UserLink from "./UserLink";
import { PrescriptionList } from "./PrescriptionListPage";
import { createBill, getPrescriptionsTo, getConfig } from "./urls";
import { MedsList } from "./Meds";
import { useNavigate } from "react-router";

const BillCreatePage = () => {
	const [checkupDate, setDate] = useState('');
	const [searchedUsers, setSearchedUsers] = useState([]);

	const [user, setUser] = useState({});

	const [pres, setPres] = useState([]);

	const [checkupFee, setCheckupFee] = useState(0);
	const [prescriptionFee, setPrescriptionFee] = useState('');

	useEffect(() => {
		const _foo = async () => {
			const res = await getConfig("DEFAULT_CHECKUP_FEE");
			if (is_response_ok(res)) { 
				setCheckupFee(res.data.data.value);
			} else {
				alert_user("Không thể lấy phí khám mặc định");
			}
		};
		_foo();
	});

	const [chosenPres, setChosenPres] = useState(null);
	const [meds, setMeds] = useState([]);

	const loadPrescriptions = async (id) => {
		const res = await getPrescriptionsTo(id);
		console.log("res")
		console.log(res.data);
		if (is_response_ok(res)) {
			setPres(res.data.data);
		} else {
			alert_user("Khong the lay danh sach don thuoc");
		}
	};

	const _addUser = (u) => {
		setUser(u);
		setSearchedUsers([]);
		loadPrescriptions(u.id);
	};

	const _choosePres = (obj) => {
		setPres([]);
		setChosenPres(obj);
		setPrescriptionFee(obj.total);
		setMeds(obj.meds);
	};

	const navigate = useNavigate();

	const _createBill = async () => {
		const res = await createBill(
			user.id,
			chosenPres.id,
			prescriptionFee
		);
		if (is_response_ok(res)) {
			alert_user("Tạo hóa đơn thành công");
			navigate("/bill/list");
		} else {
			alert_user("Tạo hóa đơn thất bại");
		}
	};

	return (
		<div class="page-panel mt-3 p-5">
			<h1 class="fw-bold lead">Tạo hóa đơn</h1>
			<hr></hr>
			<div class="input-group w-100 d-flex flex-column justify-content-center align-items-center" >
				<div class="container d-flex flex-column">
					<div>
						<label for="checkup-date-input" class="form-label">Ngày khám</label>
						<input required type="date" value={checkupDate}
							tooltip=""
							onChange={({ target }) => {
								setDate(target.value);
							}}
							class="form-control" id="checkup-date-input" />
					</div>

					<div class="mb-3 my-3">
						<div class="">
							<p class="form-label">Thêm bệnh nhân khám</p>
							{
								user ? (
									<div class="ms-3 mb-3">
										<UserLink openInNewTab name={user.name} id={user.id}></UserLink>
									</div>

								) : ''
							}
						</div>
						<UserSearchBox setSearchedUsers={setSearchedUsers} searchedUsers={searchedUsers} onAddUserCallback={_addUser}></UserSearchBox>
					</div>

					<div>
						<p class="fw-bold lead mt-3">Phiếu khám</p>
						<hr></hr>
						<PrescriptionList pres={pres} addCallback={_choosePres}></PrescriptionList>
					</div>

					<div>
						<p class="fw-bold lead mt-3">Thuốc</p>
						<hr></hr>
						<MedsList meds={meds} showAmounts></MedsList>
					</div>

					<div class="ms-auto d-flex flex-column">
						<label for="checkup-fee-input" class="form-label">Phí khám</label>
						<input id="checkup-fee-input" type="number" class="form-control text-end" 
						step="500"
						min="100000"
						disabled
						value={checkupFee}
						onChange={({target}) => {
							setCheckupFee( target.value);
						}}
						/>

						{
							chosenPres ? (
								<>
									<label for="prescription-fee-input" class="form-label mt-3">Phí thuốc</label>
									<input type="number" id="prescription-fee-input"
										min={chosenPres.total}
										step="500"
										value={prescriptionFee}
										onChange={({ target }) => {
											setPrescriptionFee(target.value);
										}}
										class="form-control text-end" />

									<p class="text-end fw-bold mt-3">Tổng giá: {get_money_text(parseInt(checkupFee) + parseInt(prescriptionFee))}</p>
								</>
							) : <></>
						}

						<button type="button" class="btn mt-3 btn-primary ms-auto" onClick={_createBill}>Tạo hóa đơn</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default BillCreatePage;
