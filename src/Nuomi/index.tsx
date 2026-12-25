import {Composition,Folder,Still} from 'remotion';
import {News} from './News';
import {story} from './story';
import {Cover} from './Cover';

export function NuomiTemplates(){
  return <Folder name="Nuomi">
    <Still id="Nuomi-4x3" width={1600} height={1200} component={Cover} defaultProps={{s:story}}/>
    <Still id="Nuomi-16x9" width={1600} height={900} component={Cover} defaultProps={{s:story}}/>
    <Composition id="Nuomi-News" width={1920} height={1080} fps={60} durationInFrames={Math.round(story.duration*60)}
      component={News} defaultProps={{s:story}} calculateMetadata={({props})=>({durationInFrames:Math.round(props.s.duration*60)})}/>
  </Folder>;
}
