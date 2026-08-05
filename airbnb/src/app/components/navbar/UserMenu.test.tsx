import { render, screen, fireEvent } from '@testing-library/react';
import UserMenu from './UserMenu';

describe('UserMenu Component', () => {
    it('renders correctly', () => {
        render(<UserMenu />);
        expect(screen.getByText('Airbnb your home')).toBeInTheDocument();
    });

    it('toggles the menu on click', () => {
        render(<UserMenu />);

        // Menu should be closed initially
        expect(screen.queryByText('Login')).not.toBeInTheDocument();

        // Find the button (avatar is inside it) and click it
        // The div enclosing avatar has a click handler to toggle
        // but it doesn't have a distinct role/label.
        // It has a toggleOpen() onClick. Wait, in UserMenu.tsx:
        /*
        <div
            onClick={() => toggleOpen()}
            className="p-4 md:py-1 md:px-2 border-[1px] border-x-neutral-200
                flex flex-row items-center gap-3 rounded-full cursor-pointer hover:shadow-md transition"
        >
            <AiOutlineMenu />
            <div className='hidden md:block'>
                <Avatar />
            </div>
        </div>
        */
        // Let's grab it via Avatar's parent or just click the avatar which bubbles up.
        const avatar = screen.getByAltText('Avatar');
        fireEvent.click(avatar);

        // Menu should be open
        expect(screen.getByText('Login')).toBeInTheDocument();
        expect(screen.getByText('SignUp')).toBeInTheDocument();
        expect(screen.getByText('Contact Us')).toBeInTheDocument();

        // Click again to close
        fireEvent.click(avatar);
        expect(screen.queryByText('Login')).not.toBeInTheDocument();
    });
});
