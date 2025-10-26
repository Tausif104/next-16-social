import { Banana } from 'lucide-react'
import { Button } from '../ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import Link from 'next/link'

const Header = () => {
  const user = true

  return (
    <header className='py-4 sm:px-0 px-4'>
      <div className='container mx-auto'>
        <div className='flex justify-between items-center'>
          <div>
            <Link href='/' className='flex items-center gap-2'>
              <Banana /> <span className='font-bold'>Social</span>
            </Link>
          </div>
          {user ? (
            <div>
              <DropdownMenu>
                <DropdownMenuTrigger className='cursor-pointer'>
                  <Avatar>
                    <AvatarImage
                      src='https://github.com/shadcn.png'
                      alt='@shadcn'
                    />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align='end'>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                  <DropdownMenuItem>Log Out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <div className='flex gap-2'>
              <Button asChild>
                <Link href='/login'>Login</Link>
              </Button>
              <Button variant='outline' asChild>
                <Link href='/register'>Register</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
