import PostItem from './post-item'
import { posts } from '@/data/posts'

const PostsList = () => {
  return (
    <div className='container mx-auto lg:w-5/12 md:w-8/12 w-full sm:px-0 px-5'>
      <div className='flex flex-col gap-5 my-6'>
        {posts.map((post) => (
          <PostItem key={post.id} post={post} />
        ))}
      </div>
    </div>
  )
}

export default PostsList
