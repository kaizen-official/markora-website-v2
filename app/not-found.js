"use client";

import BgLayout from '@/components/layout/bgLayout';
import Link from 'next/link';
import { IconHome, IconArrowLeft } from '@tabler/icons-react';

export default function NotFound() {
  return (
    <BgLayout>
      <div className='min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8'>
        <div className='max-w-2xl w-full text-center'>
          <div className='mb-8'>
            <h1 className='text-9xl font-bold text-horizon'>404</h1>
            <h2 className='text-4xl font-bold text-oceanic mt-4 mb-4'>
              Page Not Found
            </h2>
            <p className='text-xl text-muted-foreground mb-8'>
              Sorry, the page you are looking for does not exist or has been moved.
            </p>
          </div>

          <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
            <button
              onClick={() => window.history.back()}
              title="Go back to previous page"
              className='flex items-center gap-2 bg-light-grey text-oceanic px-6 py-3 rounded-lg font-semibold hover:bg-stone/30 transition-all'
            >
              <IconArrowLeft size={20} />
              Go Back
            </button>
            <Link href='/' title="Return to homepage">
              <span className='flex items-center gap-2 bg-horizon text-blackout px-6 py-3 rounded-lg font-semibold hover:bg-oceanic hover:text-blackout transition-all shadow-lg hover:shadow-xl'>
                <IconHome size={20} />
                Go Home
              </span>
            </Link>
          </div>

          <div className='mt-12'>
            <p className='text-muted-foreground mb-4'>Looking for something? Try one of these:</p>
            <div className='flex flex-wrap justify-center gap-3'>
              <Link href='/about' className='text-horizon hover:text-tailwind font-medium'>
                About
              </Link>
              <span className='text-muted-foreground/40'>|</span>
              <Link href='/services' className='text-horizon hover:text-tailwind font-medium'>
                Services
              </Link>
              <span className='text-muted-foreground/40'>|</span>
              <Link href='/process' className='text-horizon hover:text-tailwind font-medium'>
                Process
              </Link>
              <span className='text-muted-foreground/40'>|</span>
              <Link href='/contact' className='text-horizon hover:text-tailwind font-medium'>
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </BgLayout>
  );
}
