const languageColors = {
	JavaScript: '#F7DF1E',
	TypeScript: '#3178C6',
	Python: '#3776AB',
	Java: '#B07219',
	C: '#F34B7D',
	'C++': '#3572A5',
	'C#': '#178600',
	Ruby: '#CC342D',
	Go: '#00ADD8',
	Rust: '#DEA584',
	HTML: '#E34C26',
	CSS: '#563D7C',
	Shell: '#89E051',
	PHP: '#4F5D95',
};

function RepoCard({ repo }) {
	const color = languageColors[repo.language] || '#64748B';

	return (
		<a
			href={repo.html_url}
			target='_blank'
			rel='noreferrer'
			className='block bg-[#0F1623] border border-[#1C2740] rounded-xl p-4 hover:border-[#F5A623] transition-colors'>
			<div className='flex items-start justify-between gap-2 mb-2'>
				<span className='text-[#E8EDF5] text-sm font-medium truncate'>
					{repo.name}
				</span>
				<span className='shrink-0 text-[11px] bg-[#F5A623]/10 text-[#F5A623] border border-[#F5A623]/20 px-2 py-0.5 rounded-full'>
					Public
				</span>
			</div>

			<p className='text-[#64748B] text-[11px] leading-relaxed mb-3 min-h-[32px] line-clamp-2'>
				{repo.description || 'No description'}
			</p>

			<div className='flex items-center gap-3'>
				{repo.language && (
					<div className='flex items-center gap-1.5'>
						<div
							className='w-2 h-2 rounded-full shrink-0'
							style={{ backgroundColor: color }}
						/>
						<span className='text-[#64748B] text-[11px]'>{repo.language}</span>
					</div>
				)}
				<div className='flex items-center gap-1 text-[#64748B] text-[11px]'>
					<svg className='w-3 h-3' fill='currentColor' viewBox='0 0 24 24'>
						<path d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' />
					</svg>
					{repo.stargazers_count >= 1000
						? `${(repo.stargazers_count / 1000).toFixed(1)}k`
						: repo.stargazers_count}
				</div>
			</div>
		</a>
	);
}

export default RepoCard;
