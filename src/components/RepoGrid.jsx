import RepoCard from './RepoCard';

function RepoGrid({ repos }) {
	if (!repos.length) {
		return (
			<div className='text-[#64748B] text-sm text-center py-10'>
				No public repositories found.
			</div>
		);
	}

	return (
		<div>
			<div className='flex items-center justify-between mb-4'>
				<h3 className='text-[#E8EDF5] text-sm font-semibold'>Repositories</h3>
				<span className='text-[#64748B] text-xs'>sorted by stars</span>
			</div>
			<div className='grid grid-cols-2 gap-3'>
				{repos.map((repo) => (
					<RepoCard key={repo.id} repo={repo} />
				))}
			</div>
		</div>
	);
}

export default RepoGrid;
