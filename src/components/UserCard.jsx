function UserCard({ user }) {
	const initials = user.name
		? user.name
				.split(' ')
				.map((n) => n[0])
				.join('')
				.slice(0, 2)
				.toUpperCase()
		: user.login.slice(0, 2).toUpperCase();

	return (
		<div className='bg-[#0F1623] border border-[#1C2740] rounded-2xl p-6'>
			<div className='flex justify-center mb-4'>
				{user.avatar_url ? (
					<img
						src={user.avatar_url}
						alt={user.login}
						className='w-16 h-16 rounded-full border-2 border-[#F5A623] p-0.5'
					/>
				) : (
					<div className='w-16 h-16 rounded-full border-2 border-[#F5A623] bg-[#F5A623]/10 flex items-center justify-center text-[#F5A623] font-semibold text-lg'>
						{initials}
					</div>
				)}
			</div>

			<div className='text-center mb-4'>
				<h2 className='font-semibold text-[#E8EDF5] text-base'>
					{user.name || user.login}
				</h2>
				<p className='text-[#F5A623] text-sm mt-0.5'>@{user.login}</p>
			</div>

			{user.bio && (
				<p className='text-[#94A3B8] text-xs text-center leading-relaxed mb-4'>
					{user.bio}
				</p>
			)}

			<div className='grid grid-cols-3 gap-1.5 mb-4'>
				<div className='bg-[#080C14] rounded-lg py-2 text-center'>
					<div className='text-[#F5A623] font-semibold text-sm font-mono'>
						{user.public_repos}
					</div>
					<div className='text-[#64748B] text-[11px] mt-0.5'>Repos</div>
				</div>
				<div className='bg-[#080C14] rounded-lg py-2 text-center'>
					<div className='text-[#F5A623] font-semibold text-sm font-mono'>
						{user.followers >= 1000
							? `${(user.followers / 1000).toFixed(0)}K`
							: user.followers}
					</div>
					<div className='text-[#64748B] text-[11px] mt-0.5'>Followers</div>
				</div>
				<div className='bg-[#080C14] rounded-lg py-2 text-center'>
					<div className='text-[#F5A623] font-semibold text-sm font-mono'>
						{user.following}
					</div>
					<div className='text-[#64748B] text-[11px] mt-0.5'>Following</div>
				</div>
			</div>

			<div className='border-t border-[#1C2740] pt-4 flex flex-col gap-2'>
				{user.location && (
					<div className='flex items-center gap-2 text-[#64748B] text-xs'>
						<svg
							className='w-3.5 h-3.5 shrink-0'
							fill='none'
							stroke='currentColor'
							strokeWidth='2'
							viewBox='0 0 24 24'>
							<path d='M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z' />
							<circle cx='12' cy='10' r='3' />
						</svg>
						{user.location}
					</div>
				)}
				{user.company && (
					<div className='flex items-center gap-2 text-[#64748B] text-xs'>
						<svg
							className='w-3.5 h-3.5 shrink-0'
							fill='none'
							stroke='currentColor'
							strokeWidth='2'
							viewBox='0 0 24 24'>
							<path d='M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z' />
						</svg>
						{user.company}
					</div>
				)}
				{user.blog && (
					<div className='flex items-center gap-2 text-[#64748B] text-xs'>
						<svg
							className='w-3.5 h-3.5 shrink-0'
							fill='none'
							stroke='currentColor'
							strokeWidth='2'
							viewBox='0 0 24 24'>
							<path d='M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71' />
							<path d='M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71' />
						</svg>
						<a
							href={user.blog}
							target='_blank'
							rel='noreferrer'
							className='hover:text-[#F5A623] transition-colors truncate'>
							{user.blog}
						</a>
					</div>
				)}
			</div>
		</div>
	);
}

export default UserCard;
