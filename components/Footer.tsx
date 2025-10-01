import { Twitter, Linkedin } from 'lucide-react';
import SocialLinks from  "./SocialLinks"
export function Footer() {
  return (
    <footer className="bg-background-light dark:bg-background-dark border-t border-border-light dark:border-border-dark">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center space-x-6">
          <footer className="bg-gray-100 py-6 text-center">
      <SocialLinks />
    </footer>
        </div>
        <nav className="mt-8 flex flex-wrap justify-center -mx-5 -my-2">
          <div className="px-5 py-2">
            <a className="text-base text-muted-light dark:text-muted-dark hover:text-foreground-light dark:hover:text-foreground-dark cursor-pointer">
              Terms of Service
            </a>
          </div>
          <div className="px-5 py-2">
            <a className="text-base text-muted-light dark:text-muted-dark hover:text-foreground-light dark:hover:text-foreground-dark cursor-pointer">
              Privacy Policy
            </a>
          </div>
          <div className="px-5 py-2">
            <a className="text-base text-muted-light dark:text-muted-dark hover:text-foreground-light dark:hover:text-foreground-dark cursor-pointer">
              Contact Us
            </a>
          </div>
        </nav>
        <div className="px-7 py-10 text-center">
       <p className="text-md text-gray-700">© 2025 SkillCaptain. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}