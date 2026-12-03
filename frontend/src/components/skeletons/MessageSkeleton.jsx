// const MessageSkeleton = () => {
// 	return (
// 		<>
// 			<div className='flex gap-3 items-center'>
// 				<div className='skeleton w-10 h-10 rounded-full shrink-0'></div>
// 				<div className='flex flex-col gap-1'>
// 					<div className='skeleton h-4 w-40'></div>
// 					<div className='skeleton h-4 w-40'></div>
// 				</div>
// 			</div>
// 			<div className='flex gap-3 items-center justify-end'>
// 				<div className='flex flex-col gap-1'>
// 					<div className='skeleton h-4 w-40'></div>
// 				</div>
// 				<div className='skeleton w-10 h-10 rounded-full shrink-0'></div>
// 			</div>
// 		</>
// 	);
// };
// export default MessageSkeleton;

const MessageSkeleton = () => {
	return (
		<>
			{/* Incoming message skeleton */}
			<div className="flex gap-3 items-center">
				<div className="skeleton w-10 h-10 rounded-full shrink-0"></div>

				<div className="flex flex-col gap-2">
					<div className="skeleton h-3 w-32"></div>
					<div className="skeleton h-4 w-52"></div>
				</div>
			</div>

			{/* Outgoing message skeleton */}
			<div className="flex gap-3 items-center justify-end mt-4">
				<div className="flex flex-col gap-2 items-end">
					<div className="skeleton h-3 w-24"></div>
					<div className="skeleton h-4 w-48"></div>
				</div>

				<div className="skeleton w-10 h-10 rounded-full shrink-0"></div>
			</div>

			{/* Incoming message skeleton */}
			<div className="flex gap-3 items-center mt-4">
				<div className="skeleton w-10 h-10 rounded-full shrink-0"></div>

				<div className="flex flex-col gap-2">
					<div className="skeleton h-3 w-28"></div>
					<div className="skeleton h-4 w-44"></div>
				</div>
			</div>
		</>
	);
};

export default MessageSkeleton;