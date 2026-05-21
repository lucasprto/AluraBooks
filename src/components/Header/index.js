
import Logo from '../logo';
import OpcoesHeader from '../OpcoesHeader';
import IconesHeader from '../IconesHeader';
import styled from 'styled-components'; 

const HeaderContainer = styled.header`
    background-color: #fff;
    display: flex;
    justify-content: center;
    align-items: center; 
    padding: 0 20px;

`

function Header(){
    return(
        <HeaderContainer>
      <Logo/>
      <OpcoesHeader/>
      <IconesHeader/>
      </HeaderContainer>   
    )
}

export default Header