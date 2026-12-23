import { useState, useEffect } from "react";
import { createMeds, getUnits } from "./urls";
import { alert_user, get_money_text, is_response_ok } from "./utils";
import { useNavigate } from "react-router";

export const Unit = ({name}) => {
	return (
		<p class="p-0 m-0">{name}</p>
	);
};

export const UnitList = ({unit, setUnit, callback}) => {
	const [units, setUnits] = useState([]);

	useEffect(() => {
		const foo = async () => {
			const res = await getUnits();
			console.log("res unit")
			console.log(res.data)
			if (is_response_ok(res)) {
				setUnits(res.data.data);
			} else {
				alert_user("Không thể lấy đơn vị");
			}
		};
		foo();
	}, []);

	const _chooseUnit = (val) => {
		// document.getElementById("unit-"+val.id).classList.add("ms-2")
		setUnit(val);
	};

	return (
		<div>
			<p class="fw-bold">Chọn đơn vị</p>
			{
				units.map((val) => {
					return (
						<div id={"unit-"+val.id} key={val.id} class="d-flex flex-row w-100 border rounded p-3 mb-3 justify-content-center align-items-center">
							<Unit name={val.name}/>
							<button type="button" class="btn btn-primary align-self-end ms-auto" onClick={() => {
								_chooseUnit(val);
								callback(val);
							}} >Chọn</button>
						</div>
					)
				})
			}

			<p class="fw-bold">Đơn vị được chọn</p>
			{
				unit ? (
						<div id="selected-unit" class="d-flex flex-row w-100 border rounded p-3 mb-3 justify-content-center align-items-center bg-primary text-light">
							<Unit name={unit.name}/>
						</div>
				) : <></>
			}
		</div>
	)
}

export const MedsEditor = ({name, setName, price, setPrice, callback, unit, setUnit}) => {
	const _chooseUnit = (val) => {
		setUnit(val);
	};

	return (
		<div class="d-flex flex-column">
			<label for="name-input" class="form-label">Tên thuốc</label>
			<input required type="text" value={name}
				onChange={({ target }) => {
					setName(target.value);
				}}
				class="form-control mb-3" id="name-input" />
			
			<UnitList unit={unit} setUnit={setUnit} callback={_chooseUnit}></UnitList>

			<label for="price-input" class="form-label">Giá thuốc</label>
			<input required type="number" value={price}
				min="0"
				step="500"
				onChange={({ target }) => {
					setPrice(target.value);
				}}
				class="form-control" id="price-input" />

			<p class="align-self-end mt-3">Giá thuốc: {get_money_text(parseInt(price))}</p>

			<button type="button" class="btn btn-primary mt-3 align-self-end" onClick={
				callback
			}>Tạo thuốc</button>
		</div>
	);
};

const MedsCreatePage = () => {
	const [name, setName] = useState('');
	const [price, setPrice] = useState(0);

	const [unit, setUnit] = useState({});

	const navigate = useNavigate();

	const _createMeds = async () => {
		const res = await createMeds(name, unit.id, parseInt(price));
		if (is_response_ok(res)) {
			alert_user("Tạo thuốc thành công");
			navigate("/meds");
		} else {
			alert_user("Tạo thuốc thất bại");
		}
	};

	return (
		<div class="page-panel mt-3 p-5">
			<h1 class="fw-bold lead">Tạo thuốc</h1>
			<hr />
			<div class="w-50 align-self-center">
				<MedsEditor name={name} setName={setName} price={price} setPrice={setPrice} callback={_createMeds}
				unit={unit} setUnit={setUnit}
				></MedsEditor>
			</div>
		</div>
	);

};

export default MedsCreatePage;
