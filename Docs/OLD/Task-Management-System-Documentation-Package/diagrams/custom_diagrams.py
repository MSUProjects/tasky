"""Editable matplotlib source for the custom UML/DFD diagrams in this package."""
from pathlib import Path
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Ellipse, FancyArrowPatch, Circle

OUT = Path(__file__).parent
NAVY='#17243A'; PURPLE='#7B4DFF'; TEAL='#18A999'; SKY='#EAF1FB'; LAV='#F1EDFF'; MINT='#E7F7F3'; AMBER='#FFF3DD'; INK='#253247'; MUTED='#63738A'; BORDER='#D7DFEA'; RED='#FCE8E8'; WHITE='#FFFFFF'
plt.rcParams['font.family'] = 'DejaVu Sans'

def setup(title, xlim=(0,10), ylim=(0,7)):
    fig, ax = plt.subplots(figsize=(8.4,5.8), dpi=220)
    ax.set_xlim(*xlim); ax.set_ylim(*ylim); ax.axis('off')
    ax.text((xlim[0]+xlim[1])/2, ylim[1]-0.12, title, ha='center', va='top', fontsize=15, weight='bold', color=NAVY)
    return fig, ax

def box(ax, x, y, w, h, text, fc=SKY, ec=BORDER, fs=9.2, weight='normal', radius=.12):
    p=FancyBboxPatch((x-w/2,y-h/2),w,h,boxstyle=f'round,pad=0.04,rounding_size={radius}',fc=fc,ec=ec,lw=1.25)
    ax.add_patch(p); ax.text(x,y,text,ha='center',va='center',fontsize=fs,color=INK,weight=weight,wrap=True)

def ellipse(ax, x, y, w, h, text, fc=MINT, ec=TEAL, fs=8.7):
    p=Ellipse((x,y),w,h,fc=fc,ec=ec,lw=1.2)
    ax.add_patch(p); ax.text(x,y,text,ha='center',va='center',fontsize=fs,color=INK,wrap=True)

def arrow(ax, a, b, text='', color=MUTED, style='-|>', lw=1.0, rad=0.0, fs=7.3, dashed=False):
    p=FancyArrowPatch(a,b,arrowstyle=style,mutation_scale=10,lw=lw,color=color,connectionstyle=f'arc3,rad={rad}',linestyle='--' if dashed else '-')
    ax.add_patch(p)
    if text:
        mx=(a[0]+b[0])/2; my=(a[1]+b[1])/2
        ax.text(mx,my+0.10,text,ha='center',va='bottom',fontsize=fs,color=MUTED,bbox=dict(fc='white',ec='none',alpha=.82,pad=1.2))

def save(fig, name):
    fig.savefig(OUT/(name+'.png'),bbox_inches='tight',facecolor='white')
    fig.savefig(OUT/(name+'.svg'),bbox_inches='tight',facecolor='white')
    plt.close(fig)

# Use-case diagram: stick actors and system boundary
fig,ax=setup('Figure 4.1  |  Use-case view', (0,10), (0,6.5))
ax.add_patch(FancyBboxPatch((2.0,.5),7.6,5.45,boxstyle='round,pad=.04,rounding_size=.14',fc='#FBFCFE',ec='#AEBBD0',lw=1.4))
ax.text(5.8,5.72,'TaskNest application boundary',ha='center',va='center',fontsize=10,weight='bold',color=NAVY)
def actor(x,y,label):
    ax.add_patch(Circle((x,y+.35),.12,fc='white',ec=NAVY,lw=1.2))
    ax.plot([x,x],[y+.23,y-.18],color=NAVY,lw=1.3)
    ax.plot([x-.18,x+.18],[y+.08,y+.08],color=NAVY,lw=1.3)
    ax.plot([x,x-.16],[y-.18,y-.42],color=NAVY,lw=1.3)
    ax.plot([x,x+.16],[y-.18,y-.42],color=NAVY,lw=1.3)
    ax.text(x,y-.62,label,ha='center',va='top',fontsize=8.7,weight='bold',color=NAVY)
actor(.9,4.45,'Student / USER'); actor(.9,1.55,'Administrator / ADMIN')
usecases=[(3.3,4.65,'Register / log in',LAV,PURPLE),(5.75,4.65,'Create / edit tasks',MINT,TEAL),(8.1,4.65,'View / search / filter',MINT,TEAL),(3.3,3.25,'Complete / reopen',MINT,TEAL),(5.75,3.25,'View task details',MINT,TEAL),(8.1,3.25,'Browse completed tasks',MINT,TEAL),(3.3,1.85,'Delete own task',MINT,TEAL),(5.75,1.85,'Switch light / dark theme',SKY,'#9DB5D2'),(8.1,1.85,'List / delete users',AMBER,'#D6A94B')]
for x,y,t,fc,ec in usecases: ellipse(ax,x,y,2.0,.68,t,fc,ec,8.1)
# student associations
for x,y,*_ in usecases[:8]: arrow(ax,(1.35,4.45),(x-1.0,y),color='#9AA9BB',lw=.8,rad=0.0)
# admin: login, theme, user administration
arrow(ax,(1.35,1.55),(2.3,4.65),color='#C49A45',lw=.9,rad=-.08)
arrow(ax,(1.35,1.55),(4.75,1.85),color='#C49A45',lw=.9,rad=.05)
arrow(ax,(1.35,1.55),(7.1,1.85),color='#C49A45',lw=.9,rad=.08)
save(fig,'02_use_case')

# DFD Level 1 with three clear processes and two stores
fig,ax=setup('Figure 4.3  |  Data Flow Diagram - Level 1', (0,10), (0,6.5))
box(ax,.85,4.6,1.35,.75,'Student',SKY,'#9DB5D2',9.5,'bold')
box(ax,.85,1.55,1.55,.75,'Administrator',AMBER,'#D6A94B',9.3,'bold')
ellipse(ax,4.05,4.8,2.25,1.0,'1.0\nAuthenticate / register',LAV,PURPLE,9.2)
ellipse(ax,4.05,3.1,2.25,1.0,'2.0\nManage personal tasks',MINT,TEAL,9.2)
ellipse(ax,4.05,1.35,2.25,1.0,'3.0\nManage user accounts',AMBER,'#D6A94B',9.0)
box(ax,8.35,4.55,1.55,.95,'D1  USERS\naccounts + roles',SKY,'#9DB5D2',8.8,'bold')
box(ax,8.35,2.55,1.55,.95,'D2  TASKS\ntask records',MINT,TEAL,8.8,'bold')
arrow(ax,(1.55,4.6),(2.9,4.8),'signup / login',fs=7.5)
arrow(ax,(2.9,4.45),(1.55,4.25),'identity + role',fs=7.2,rad=.08)
arrow(ax,(1.55,4.2),(2.9,3.2),'task commands',fs=7.3,rad=-.05)
arrow(ax,(2.9,2.85),(1.55,3.95),'task records / status',fs=7.1,rad=-.05)
arrow(ax,(1.65,1.55),(2.9,1.45),'user list / delete',fs=7.2)
arrow(ax,(2.9,1.1),(1.65,1.2),'summary / result',fs=7.1)
arrow(ax,(5.2,4.8),(7.55,4.6),'lookup / insert user',fs=7.3)
arrow(ax,(7.55,4.25),(5.2,4.45),'account record',fs=7.2)
arrow(ax,(5.2,3.25),(7.55,4.25),'verify owner',fs=7.2,rad=-.1)
arrow(ax,(7.55,2.85),(5.2,3.0),'user identity',fs=7.2,rad=-.1)
arrow(ax,(5.2,3.0),(7.55,2.6),'CRUD task data',fs=7.2)
arrow(ax,(7.55,2.25),(5.2,2.85),'task rows',fs=7.2)
arrow(ax,(5.2,1.45),(7.55,4.15),'list / delete user',fs=7.2,rad=.18)
# labels
ax.text(5.0,.35,'Processes validate the authenticated role and task ownership before data is changed.',ha='center',fontsize=8.3,color=MUTED)
save(fig,'04_dfd_level_1')

# Compact selected class diagram; actual service/controller/repository/entity names
fig,ax=setup('Figure 4.5  |  Selected implementation class diagram', (0,10), (0,6.5))
box(ax,1.6,5.05,2.35,1.05,'TaskController\n+ createTask(...)\n+ get / update / delete\n+ doneTask / pendingTask',SKY,'#9DB5D2',8.2,'normal')
box(ax,4.55,5.05,2.25,1.05,'TaskService (interface)\n+ create / get / update\n+ delete / done / pending',LAV,PURPLE,8.0)
box(ax,4.55,3.3,2.55,1.18,'TaskServiceImpl\n- taskRepository\n- userRepository\n+ requireCurrentUser(...)\n+ findOwnedTask(...)',MINT,TEAL,8.2)
box(ax,8.1,3.3,2.55,1.18,'TaskRepository\nJpaRepository<Task, Integer>\n+ findAllByUserId(id)',SKY,'#9DB5D2',8.1)
box(ax,8.1,1.5,2.55,1.18,'Task entity\nid, task, details\ncompleted, taskCreatedAt\nuser: User (@ManyToOne)',AMBER,'#D6A94B',8.0)
box(ax,1.6,1.5,2.55,1.18,'UserRepository\nJpaRepository<User, Long>\n+ findByUsernameOrEmail(...)\n+ existsByEmail / Username(...)',SKY,'#9DB5D2',7.9)
box(ax,4.55,1.5,2.55,1.18,'User entity\nid, username, email\npassword, role\ntaskList: List<Task> (@OneToMany)',AMBER,'#D6A94B',8.0)
arrow(ax,(2.8,5.05),(3.4,5.05),'calls')
arrow(ax,(4.55,4.5),(4.55,3.9),'implemented by',dashed=True)
arrow(ax,(5.85,3.3),(6.8,3.3),'uses')
arrow(ax,(4.55,2.7),(2.5,2.0),'uses',rad=-.1)
arrow(ax,(7.2,3.0),(7.85,2.1),'persists',rad=.05)
arrow(ax,(3.0,1.5),(3.25,1.5),'',style='-')
arrow(ax,(6.0,1.5),(6.75,1.5),'references',dashed=True)
ax.text(5.0,.35,'AuthController / AuthServiceImpl / UserRepository follow the same layered pattern.',ha='center',fontsize=8.1,color=MUTED)
save(fig,'06_class_diagram')

# UML-style sequence for task creation
fig,ax=setup('Figure 4.6  |  Sequence - create task', (0,10), (0,7))
participants=[('Browser /\nTaskEditor',.9),('Task API\nservice',2.5),('Spring\nSecurity',4.05),('Task\nController',5.55),('TaskService\nImpl',7.05),('Repositories +\nMySQL',8.75)]
for label,x in participants:
    box(ax,x,5.85,1.28,.65,label,SKY if x<4 else (MINT if x<8 else AMBER),'#9DB5D2' if x<4 else (TEAL if x<8 else '#D6A94B'),7.7,'bold')
    ax.plot([x,x],[5.5,.7],color='#A9B6C7',lw=.85,ls=(0,(3,3)))
messages=[
    (0,1,'1  Submit task + userId'),
    (1,2,'2  POST + Basic Authorization'),
    (2,3,'3  Authenticated USER principal'),
    (3,4,'4  createTask(task, id, principal)'),
    (4,5,'5  Find principal; verify user ID'),
    (5,4,'6  Load target User record'),
    (4,5,'7  Save Task with owning User'),
    (5,4,'8  Saved row + generated ID'),
    (4,3,'9  ApiResponse(message, savedTask)'),
    (3,1,'10  HTTP 201 + JSON response'),
    (1,0,'11  Show success; refresh task list'),
]
y=5.0
for sender,receiver,label in messages:
    x1=participants[sender][1]; x2=participants[receiver][1]
    # nudge labels toward empty space; alternate slight offset
    p=FancyArrowPatch((x1,y),(x2,y),arrowstyle='-|>',mutation_scale=9,lw=1.05,color=PURPLE if sender<receiver else TEAL,connectionstyle='arc3,rad=0')
    ax.add_patch(p)
    ax.text((x1+x2)/2,y+.10,label,ha='center',va='bottom',fontsize=7.5,color=INK,bbox=dict(fc='white',ec='none',alpha=.9,pad=1.0))
    y-=.38
ax.text(5,.25,'The backend derives the requester identity from HTTP Basic authentication; the path userId is checked against it.',ha='center',fontsize=7.9,color=MUTED)
save(fig,'07_sequence_create_task')
