import FeatureCard from '../../Cards/FeatureCard.jsx';
import { APP_FEATURES } from '../../../utils/data.js';

const Features = () => {

    const getCards = () => APP_FEATURES.map((feature,index) => <FeatureCard title={feature.title} index={index} description={feature.description}/>)

    const getHeaderText = () => <h1 className="w-full text-center text-3xl font-medium">Features That Make You Shine!</h1>

    return (<div id="features" className="w-full mt-25">

            {getHeaderText()}

            {/* Produces card layout by setting up grid & centering it */}
            <div id="cards" className="w-full flex justify-center mt-20">
                <div id="cards-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {getCards()}
                </div>
            </div>

        </div>);
}

export default Features;