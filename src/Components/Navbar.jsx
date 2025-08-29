import {
  Navbar as Heronavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Button,
} from '@heroui/react';
import { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

import { TokenContext } from '../context/AuthContextComponent';

export default function Navbar() {
  const { isloggedin, setIsloggedin } = useContext(TokenContext);

  const navigat = useNavigate();
  function Logout() {
    localStorage.removeItem('token');
    setIsloggedin(false);
    navigat('/login');
  }

  return (
    <Heronavbar position="sticky">
      <NavbarBrand>
        <NavLink to={'/'} className="font-bold text-inherit cursor-pointer">
          Social App
        </NavLink>
      </NavbarBrand>

      <NavbarContent justify="end">
        {isloggedin ? (
          <NavbarItem>
            <Button onPress={Logout} color="danger" variant="flat">
              Log out
            </Button>
          </NavbarItem>
        ) : (
          <>
            <NavbarItem className="hidden lg:flex bg-blue-500 py-2 px-4 text-white rounded-2xl">
              <NavLink to={'/Login'}>Login</NavLink>
            </NavbarItem>
            <NavbarItem className="hidden lg:flex bg-gray-500  py-2 px-4 text-white rounded-2xl">
              <NavLink to={'/register'}>Log up</NavLink>
            </NavbarItem>
          </>
        )}
      </NavbarContent>
    </Heronavbar>
  );
}
