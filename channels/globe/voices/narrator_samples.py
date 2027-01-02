import torch,sys,soundfile as sf,numpy as np,warnings,logging;warnings.filterwarnings('ignore');logging.disable(50);torch.set_num_threads(2)
from chatterbox.tts import ChatterboxTTS
m=ChatterboxTTS.from_local('/opt/cbm/base','cpu')
P=["New Jersey, nineteen seventeen. You're sixteen, and you just got the best job in town.","You paint watch dials with radium. And the paint glows in the dark!","At home, you turn off the lamp. You smile, and your teeth glow too.","Five years later, your best friend has a toothache. The dentist pulls the tooth. Then another. Then another.","One morning, her chair is empty."]
for v in sys.argv[1:]:
    if v!='base':m.prepare_conditionals(f'ref_{v}.wav',exaggeration=.6)
    o=[]
    for i,t in enumerate(P):
        torch.manual_seed(40+i);x=m.generate(t,exaggeration=[.55,.7,.55,.6,.6][i],cfg_weight=.4,temperature=.7)[0].numpy();w=np.where(np.abs(x)>.01)[0];x=x[max(0,w[0]-500):w[-1]+2400];x*=.1/np.sqrt((x[np.abs(x)>.01]**2).mean());o+=[x,np.zeros(int(24000*[.3,.35,.45,.6,.3][i]))]
    x=np.concatenate(o);sf.write(v+'.wav',np.clip(x,-.95,.95),24000);print(v,len(x)/24000,flush=True)
