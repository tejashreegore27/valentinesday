import milkmocha from './assets/milkmocha.gif'

export default function Container2(){
    const url = "https://www.google.com/search?q=valentine+gift+ideas+for+her";
    return (
        <div className="c2">
            <img className="thanks-img" src={milkmocha} alt="thank you image" />
            <button className='button' 
                    onClick={() => window.open(url, '_blank', 'noopener, noreferrer')}
                    style={{width: '140px'}}>Click Here</button>
        </div>
    );
}