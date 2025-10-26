import Link from 'next/link'
import { Clock, ThumbsUp, MessageCircle } from 'lucide-react'

const PostItem = ({ post }) => {
  return (
    <div className='border border-slate-300 p-5 rounded-xl'>
      <div className='flex items-center justify-between'>
        <Link href='/' className='hover:underline font-bold'>
          {post.author}
        </Link>
        <span className='flex gap-1'>
          <Clock width={15} /> <span className='text-[15px]'>{post.date}</span>
        </span>
      </div>
      <div className='py-4'>
        <p className='text-neutral-500 text-[14px]'>{post.content}</p>
      </div>
      <div className='flex items-center gap-4'>
        <div className='flex items-center gap-1'>
          <ThumbsUp width={15} />{' '}
          <span className='text-[15px]'>{post.likes} Likes</span>
        </div>
        <div className='flex items-center gap-1'>
          <MessageCircle width={15} />{' '}
          <span className='text-[15px]'>{post.comments} Comments</span>
        </div>
      </div>
    </div>
  )
}

export default PostItem
