import React, { useEffect, useState } from 'react';
import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

import './theme/variables.css';
import './index.css';

import { HomeGallery } from './pages/HomeGallery';
import { EditorPage } from './pages/EditorPage';
import { admobService } from './services/admobService';
import {
  DEFAULT_USER_PROFILE,
  loadCustomTemplates,
  loadUserProfile
} from './services/preferencesService';
import type { BannerTemplate, UserProfile } from './types/banner';

setupIonicReact({
  mode: 'md'
});

const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [customTemplates, setCustomTemplates] = useState<BannerTemplate[]>([]);
  const [profileLoaded, setProfileLoaded] = useState(false);

  useEffect(() => {
    void admobService.initialize();
    Promise.all([loadUserProfile(), loadCustomTemplates()])
      .then(([loadedProfile, loadedTemplates]) => {
        setProfile(loadedProfile);
        setCustomTemplates(loadedTemplates);
      })
      .finally(() => setProfileLoaded(true));
  }, []);

  if (!profileLoaded) {
    return null;
  }

  return (
    <IonApp>
      <IonReactRouter>
        <IonRouterOutlet>
          <Route exact path="/home">
            <HomeGallery
              profile={profile}
              onProfileChange={setProfile}
              customTemplates={customTemplates}
              onCustomTemplatesChange={setCustomTemplates}
            />
          </Route>
          <Route exact path="/editor/:templateId">
            <EditorPage
              profile={profile}
              onProfileChange={setProfile}
              customTemplates={customTemplates}
            />
          </Route>
          <Route exact path="/">
            <Redirect to="/home" />
          </Route>
        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
