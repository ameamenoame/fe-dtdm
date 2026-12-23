import { useEffect, useState } from "react";
import { getConfigs, updateConfig } from "./urls";
import { alert_user, is_response_ok } from "./utils";

const ConfigEditor = ({name, value, type}) => {
	const [input, setInput] = useState(value);


	const getInput = () => {
		if (type === 0) { // Integer value 
			return (
				<input type="number" 
				value={input}
				onChange={({target}) => {
					setInput(target.value);
				}} class="form-control" />
			);
		}
		else {
			return (
				<input type="text" 
				value={input}
				onChange={({target}) => {
					setInput(target.value);
				}} class="form-control" />
			);
		}
	};

	const _updateConfig = async () => {
		const res = await updateConfig(name, input);
		if (is_response_ok(res)) {
			alert_user("Cập nhật thành công");
		} else {
			alert_user("Cập nhật không thất bại");
		}
	};

	return (
		<form class="mb-3 d-flex flex-column">
			<p class="fw-bold lead">{name}</p>
			{getInput()}
			<button type="button" class="btn btn-primary mt-3 align-self-end"
			onClick={
				_updateConfig
			}>
				Lưu thay đổi
			</button>
		</form>
	)
};

const ConfigPage = () => {
	const [configs, setConfigs] = useState([]);
	useEffect(() => {
		const foo = async () => {
			const res = await getConfigs();
			console.log("data")
			console.log(res.data)
			if (is_response_ok(res)) {
				setConfigs(res.data.data);
			} else {
				alert_user("Không thể lấy cấu hình");
			}
		}
		foo();
	}, []);

	return (
		<div class="page-panel mt-3 p-5">
			<h1 class="fw-bold lead">Quản trị</h1>
			<hr />
			<div class="w-50 align-self-center justify-self-center">
				{
					configs.map((val) => {
						console.log('val')
						console.log(val)
						return (
							<ConfigEditor key={val.name} {...val}></ConfigEditor>
						);
					})
				}
			</div>
		</div>

	)
};

export default ConfigPage;
