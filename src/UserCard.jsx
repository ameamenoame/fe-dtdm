const UserCard = ({username, name}) => {
	return (
		<div class="d-flex flex-row justify-content-start w-100 align-items-center rounded ps-3">
			<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-user"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" /><path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" /></svg>
			<p class="p-0 ms-2 m-0">{name}</p>
			{/* <p class="text-secondary">User: {username}</p> */}
		</div>
	);
}

export default UserCard;