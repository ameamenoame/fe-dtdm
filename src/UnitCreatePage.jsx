import { useState, useEffect } from "react";
import { createUnit } from "./urls";
import { is_response_ok } from "./utils";
import { alert_user } from "./utils";

const UnitEditor = ({name, setName, callback}) => {
	return (
		<div class="d-flex flex-column">
			<label for="name-input" class="form-label">Tên đơn vị</label>
			<input required type="text" value={name}
				onChange={({ target }) => {
					setName(target.value);
				}}
				class="form-control mb-3" id="name-input" />

			<button type="button" class="btn btn-primary align-self-end" onClick={callback}>Tạo đơn vị</button>
		</div>
	);
};

const UnitCreatePage = () => {
	const [name, setName] = useState('');

	const _createUnit = async () => {
		const res = await createUnit(name.trim());
		if (is_response_ok(res)) {
			alert_user("Tạo đơn vị thành công");
		} else {
			alert_user("Tạo đơn vị thất bại");
		}
	};

	return (
		<div class="page-panel p-5 mt-3">
			<h1 class="fw-bold lead">Tạo đơn vị</h1>
			<hr></hr>
			<div class="w-50 align-self-center">
				<UnitEditor callback={_createUnit} name={name} setName={setName}></UnitEditor>
			</div>
		</div>
	)
};

export default UnitCreatePage;