import { Link } from "react-router";
function About() {
    return (
        <div>
            <div className="aboutHeader">
                <h2 className="aboutus">About us</h2>
                <h1 className="hardWork">Our accomplishments are a result <br></br>
                    of hard work, team spirit and<br></br>
                    determination</h1>
            </div>
            <div>
                <h1 className="hardWork">RecipesGroup – Who We Are, What We Do,<br></br>
                    and What We’ve Done </h1>
                <p className="aboutParas">We founded RecipesGroup in January of 2012. In October 2014, not <br></br>
                    quite 3 years later, our team reached a significant milestone – the <br></br>
                    $1million sales mark; qualifying us for membership in the Envato <br></br>
                    Power Elite program. Who are we? How did we accomplish such a <br></br>
                    remarkable sales feat in so short a time?</p>

                <p className="aboutParas">
                    Our team consists of a graphic designer, a coder, a <br></br>
                    programmer, and a jack-of-all trades support guy. We live and work in Poland. We’ve <br></br>
                    worked together for a number of years, but our turning point came in <br></br>
                    2012, when we hooked up with ThemeForest.
                </p>

                <p className="aboutParas">
                    We believe our accomplishments are a result of hard work, team spirit, <br></br>
                    and a determination to constantly improve upon our products.
                </p>

                <p className="aboutParas">
                    Our name? There’s nothing symbolic about RecipesGroup. We made it up<br></br>
                    – and we designed a logo to match.
                </p>
            </div>
            <div>
                <h1 className="hardWork"> We want to thank you for helping us making <br></br>
                    our products better and better </h1>
            </div>
        </div>
    )
}
export default About;