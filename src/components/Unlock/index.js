// Write your code here

import {useState} from 'react'

import {
  Container,
  MainContainer,
  Paragraph,
  Image,
  Button,
} from './styledComponents'

const Unlock = () => {
  const [istrue, setIstrue] = useState(true)

  const onClickBtn = () => {
    setIstrue(prevs => !prevs)
  }
  return (
    <MainContainer>
      <Container>
        <Image
          src={
            istrue
              ? 'https://assets.ccbp.in/frontend/hooks/lock-img.png'
              : 'https://assets.ccbp.in/frontend/hooks/unlock-img.png'
          }
          alt={istrue ? 'lock' : 'unlock'}
        />
        <Paragraph>
          {istrue ? 'Your Device is Locked' : 'Your Device is Unlocked'}
        </Paragraph>
      </Container>
      <br />
      <br />
      <Container>
        <Button onClick={onClickBtn}>{istrue ? 'Unlock' : 'Lock'}</Button>
      </Container>
    </MainContainer>
  )
}

export default Unlock
