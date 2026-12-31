import { useState, useEffect } from 'react';
import UserStatus from './components/UserStatus.jsx';
import HouseDetails from './components/HouseDetails.jsx';
import MachineList from './components/MachineList.jsx';
import { formatSlot, todayInBerlin, addDays, nextOpenDay } from './utils/dates.js';
import WeekGrid from './components/WeekGrid.jsx';
import MyBookings from './components/MyBookings.jsx';
import JoinHouseForm from './components/JoinHouseForm.jsx';
import CreateHouseForm from './components/CreateHouseForm.jsx';
import LoginForm from './components/LoginForm.jsx';
import RegisterForm from './components/RegisterForm.jsx';
import MemberList from './components/MemberList.jsx';
import AddMachineForm from './components/AddMachineForm.jsx';

function App() {
  const [registerResult, setRegisterResult] = useState('');
  const [loginResult, setLoginResult] = useState('');
  const [houseResult, setHouseResult] = useState('');
  const [joinResult, setJoinResult] = useState('');
  const [house, setHouse] = useState(null);
  const [houseMessage, setHouseMessage] = useState('');
  const [machines, setMachines] = useState([]);
  const [machinesMessage, setMachinesMessage] = useState('');
  const [addMachineMessage, setAddMachineMessage] = useState('');
  const [selectedMachine, setSelectedMachine] = useState(null);
  const [week, setWeek] = useState(null);
  const [weekMessage, setWeekMessage] = useState('');
  const [bookingMessage, setBookingMessage] = useState('');
  const [myBookings, setMyBookings] = useState([]);
  const [myBookingsMessage, setMyBookingsMessage] = useState('');
  const [cancelMessage, setCancelMessage] = useState('');
  const [user, setUser] = useState(null);
  const [members, setMembers] = useState([]);
  const [membersMessage, setMembersMessage] = useState('');
  const [renameMachineId, setRenameMachineId] = useState(null);
  const [authMode, setAuthMode] = useState('login');
  const [isManagingMachines, setIsManagingMachines] = useState(false);
  const houseSlug = user ? user.houseSlug : null;
  const isAdmin = user ? user.role === 'ADMIN' : false;

  function clearHouseData() {
    setHouse(null);
    setHouseMessage('');
    setHouseResult('');
    setJoinResult('');
    setMachines([]);
    setMachinesMessage('');
    setAddMachineMessage('');
    setSelectedMachine(null);
    setWeek(null);
    setWeekMessage('');
    setBookingMessage('');
    setMyBookings([]);
    setMyBookingsMessage('');
    setCancelMessage('');
    setMembers([]);
    setMembersMessage('');
    setRenameMachineId(null);
    setIsManagingMachines(false);
  }

  function toggleManageMachines() {
    setIsManagingMachines(!isManagingMachines);
    setRenameMachineId(null);
    setMachinesMessage('');
    setAddMachineMessage('');
  }

  useEffect(() => {
    let ignore = false;

    async function restoreSession() {
      const response = await fetch('http://localhost:3000/api/auth/me', {
        method: 'GET',
        credentials: 'include',
      });
      const data = await response.json();
      if (ignore) {
        return;
      }
      if (response.ok) {
        setUser(data);
        if (data.houseSlug) {
          await loadHousePage(data.houseSlug, data.role);
        }
      }
    }

    restoreSession();

    return () => {
      ignore = true;
    };
  }, []);

  function handleSwitchAuthMode() {
    setAuthMode(authMode === 'login' ? 'register' : 'login');
    setRegisterResult('');
    setLoginResult('');
  }

  async function handleRegisterSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const body = {
      name: formData.get('name'),
      email: formData.get('email'),
      password: formData.get('password'),
    };

    const response = await fetch('http://localhost:3000/api/auth/register', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (response.ok) {
      setRegisterResult('Account successfully created for ' + data.name + '.');
      setAuthMode('login');
    } else {
      setRegisterResult(data.error.message);
    }
  }

  async function handleLoginSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const body = {
      email: formData.get('email'),
      password: formData.get('password'),
    };

    const response = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (response.ok) {
      setUser(data);
      setLoginResult('');
      clearHouseData();
      if (data.houseSlug) {
        await loadHousePage(data.houseSlug, data.role);
      }
    } else {
      setLoginResult(data.error.message);
    }
  }

  async function handleLogout() {
    const response = await fetch('http://localhost:3000/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
    });
    if (response.ok) {
      setUser(null);
      setLoginResult('');
      setRegisterResult('');
      clearHouseData();
    }
  }

  async function handleCreateHouse(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const body = {
      name: formData.get('name'),
    };

    const response = await fetch('http://localhost:3000/api/houses', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (response.ok) {
      setUser({ ...user, houseSlug: data.slug, role: data.role });
      await loadHousePage(data.slug, data.role);
      setHouseMessage('You created ' + data.name + '. Share the invite code with your neighbors.');
    } else {
      setHouseResult(data.error.message);
    }
  }

  async function handleJoinHouse(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const body = {
      inviteCode: formData.get('inviteCode'),
    };

    const response = await fetch('http://localhost:3000/api/houses/join', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (response.ok) {
      setUser({ ...user, houseSlug: data.slug, role: data.role });
      await loadHousePage(data.slug, data.role);
      setHouseMessage('You joined ' + data.name + '.');
    } else {
      setJoinResult(data.error.message);
    }
  }

  async function handleLeaveHouse() {
    if (
      !window.confirm(
        'Do you really want to leave ' +
          (house ? house.name : 'this building') +
          '? Your upcoming bookings will be deleted.',
      )
    ) {
      return;
    }
    const response = await fetch(`http://localhost:3000/api/houses/${houseSlug}/leave`, {
      method: 'POST',
      credentials: 'include',
    });
    if (response.ok) {
      setUser({ ...user, houseSlug: null, role: null });
      clearHouseData();
      setHouseMessage('You left the building.');
    } else {
      const data = await response.json();
      setHouseMessage(data.error.message);
    }
  }

  async function loadHouse(slug = houseSlug) {
    if (!slug) {
      setHouse(null);
      setHouseMessage('You are not in a building.');
      return;
    }

    const response = await fetch(`http://localhost:3000/api/houses/${slug}`, {
      method: 'GET',
      credentials: 'include',
    });

    const data = await response.json();

    if (response.ok) {
      setHouse(data);
      setHouseMessage('');
    } else {
      setHouse(null);
      setHouseMessage(data.error.message);
    }
  }

  async function loadMachines(slug = houseSlug) {
    if (!slug) {
      setMachines([]);
      setMachinesMessage('You are not in a building.');
      return [];
    }

    const response = await fetch(`http://localhost:3000/api/houses/${slug}/machines`, {
      method: 'GET',
      credentials: 'include',
    });

    const data = await response.json();

    if (response.ok) {
      setMachines(data);
      setMachinesMessage('');
      return data;
    }
    setMachines([]);
    setMachinesMessage(data.error.message);
    return [];
  }

  async function loadHousePage(slug, role) {
    await loadHouse(slug);

    const machineList = await loadMachines(slug);
    const firstMachine = machineList.find((machine) => !machine.isBroken) || machineList[0];
    if (firstMachine) {
      await loadWeek(firstMachine, nextOpenDay(todayInBerlin()), slug);
    }
    await loadMyBookings(slug);
    if (role === 'ADMIN') {
      await loadMembers(slug);
    }
  }

  async function loadWeek(machine, start, slug = houseSlug) {
    setSelectedMachine(machine);

    const response = await fetch(
      `http://localhost:3000/api/houses/${slug}/machines/${machine.id}/week?start=${start}`,
      {
        method: 'GET',
        credentials: 'include',
      },
    );

    const data = await response.json();
    if (response.ok) {
      setWeek(data);
      setWeekMessage('');
    } else {
      setWeek(null);
      setWeekMessage(data.error.message);
    }
  }

  function handleOpenWeek(machine, start) {
    setBookingMessage('');
    loadWeek(machine, start);
  }

  async function bookSlot(slot) {
    setCancelMessage('');
    const response = await fetch(`http://localhost:3000/api/houses/${houseSlug}/bookings`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        machineId: week.machineId,
        startsAt: slot.startsAt,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      setBookingMessage('Booked ' + formatSlot(data) + '!');
      await loadWeek(selectedMachine, week.weekStart);
      await loadMyBookings();
    } else {
      setBookingMessage(data.error.message);
    }
  }

  async function loadMyBookings(slug = houseSlug) {
    if (!slug) {
      setMyBookings([]);
      setMyBookingsMessage('You are not in a building.');
      return;
    }

    const response = await fetch(`http://localhost:3000/api/houses/${slug}/bookings/me`, {
      method: 'GET',
      credentials: 'include',
    });

    const data = await response.json();

    if (response.ok) {
      setMyBookings(data);
      setMyBookingsMessage('');
    } else {
      setMyBookings([]);
      setMyBookingsMessage(data.error.message);
    }
  }

  async function cancelBooking(booking) {
    const label = booking.machine.name + ' ' + formatSlot(booking);
    if (!window.confirm('Do you really want to cancel ' + label + '?')) {
      return;
    }

    setBookingMessage('');

    const response = await fetch(
      `http://localhost:3000/api/houses/${houseSlug}/bookings/${booking.id}`,
      {
        method: 'DELETE',
        credentials: 'include',
      },
    );
    if (response.ok) {
      setCancelMessage('Canceled ' + label + '.');
    } else {
      const data = await response.json();
      setCancelMessage(data.error.message);
    }

    await loadMyBookings();
    if (week) {
      await loadWeek(selectedMachine, week.weekStart);
    }
  }

  async function loadMembers(slug = houseSlug) {
    if (!slug) {
      setMembers([]);
      setMembersMessage('You are not in a building.');
      return;
    }

    const response = await fetch(`http://localhost:3000/api/houses/${slug}/members`, {
      method: 'GET',
      credentials: 'include',
    });

    const data = await response.json();

    if (response.ok) {
      setMembers(data);
      setMembersMessage('');
    } else {
      setMembers([]);
      setMembersMessage(data.error.message);
    }
  }

  async function handleNewInviteCode() {
    if (!window.confirm('Create a new invite code? The old code will stop working.')) {
      return;
    }

    const response = await fetch(`http://localhost:3000/api/houses/${houseSlug}/invite-code`, {
      method: 'POST',
      credentials: 'include',
    });

    const data = await response.json();

    if (response.ok) {
      setHouse(data);
      setHouseMessage('New invite code: ' + data.inviteCode + '.');
    } else {
      setHouseMessage(data.error.message);
    }
  }

  async function handleAddMachine(e) {
    e.preventDefault();
    setMachinesMessage('');
    const form = e.target;

    const formData = new FormData(form);
    const body = {
      name: formData.get('name'),
      type: formData.get('type'),
    };

    const response = await fetch(`http://localhost:3000/api/houses/${houseSlug}/machines`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (response.ok) {
      form.reset();
      await loadMachines();
      setAddMachineMessage('Added ' + data.name + '.');
    } else {
      setAddMachineMessage(data.error.message);
    }
  }

  async function handleRenameMachine(e, machine) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const body = {
      name: formData.get('name'),
    };

    setAddMachineMessage('');

    const response = await fetch(
      `http://localhost:3000/api/houses/${houseSlug}/machines/${machine.id}`,
      {
        method: 'PATCH',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      },
    );

    const data = await response.json();

    if (response.ok) {
      setRenameMachineId(null);
      await loadMachines();
      await loadMyBookings();
      if (selectedMachine && selectedMachine.id === machine.id) {
        setSelectedMachine(data);
      }
      setMachinesMessage('Renamed ' + machine.name + ' to ' + data.name + '.');
    } else {
      setMachinesMessage(data.error.message);
    }
  }

  async function handleToggleBroken(machine) {
    const isBroken = !machine.isBroken;

    if (
      isBroken &&
      !window.confirm(
        'Mark ' + machine.name + ' as broken? Upcoming bookings on it will be marked as affected.',
      )
    ) {
      return;
    }

    setAddMachineMessage('');

    const response = await fetch(
      `http://localhost:3000/api/houses/${houseSlug}/machines/${machine.id}`,
      {
        method: 'PATCH',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ isBroken }),
      },
    );

    const data = await response.json();

    if (response.ok) {
      await loadMachines();
      await loadMyBookings();
      if (selectedMachine && selectedMachine.id === data.id) {
        setSelectedMachine(data);
        if (week) {
          await loadWeek(data, week.weekStart);
        }
      }
      setMachinesMessage(
        data.name + (data.isBroken ? ' is now marked as broken.' : ' is working again.'),
      );
    } else {
      setMachinesMessage(data.error.message);
    }
  }

  async function handleDeleteMachine(machine) {
    if (
      !window.confirm(
        'Delete ' + machine.name + '? All bookings on this machine will be deleted too.',
      )
    ) {
      return;
    }

    setAddMachineMessage('');

    const response = await fetch(
      `http://localhost:3000/api/houses/${houseSlug}/machines/${machine.id}`,
      {
        method: 'DELETE',
        credentials: 'include',
      },
    );

    if (response.ok) {
      await loadMachines();
      if (selectedMachine && selectedMachine.id === machine.id) {
        setSelectedMachine(null);
        setWeek(null);
      }
      if (myBookings.length > 0) {
        await loadMyBookings();
      }
      setMachinesMessage('Deleted ' + machine.name + '.');
    } else {
      const data = await response.json();
      setMachinesMessage(data.error.message);
    }
  }

  async function handleChangeRole(member) {
    const role = member.role === 'ADMIN' ? 'RESIDENT' : 'ADMIN';
    const isMe = member.userId === user.id;
    let question =
      'Make ' + member.name + ' ' + (role === 'ADMIN' ? 'an admin' : 'a resident') + '?';
    if (isMe) {
      question = question + ' You will lose admin rights.';
    }
    if (!window.confirm(question)) {
      return;
    }
    const response = await fetch(
      `http://localhost:3000/api/houses/${houseSlug}/members/${member.userId}`,
      {
        method: 'PATCH',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ role }),
      },
    );

    const data = await response.json();

    if (response.ok) {
      if (isMe) {
        setUser({ ...user, role: data.role });
        setMembers([]);
      } else {
        await loadMembers();
      }
      setMembersMessage(
        data.name + ' is now ' + (data.role === 'ADMIN' ? 'an admin' : 'a resident') + '.',
      );
    } else {
      setMembersMessage(data.error.message);
    }
  }

  async function handleRemoveMember(member) {
    if (
      !window.confirm(
        'Remove ' + member.name + ' from the building? Their upcoming bookings will be deleted.',
      )
    ) {
      return;
    }

    const response = await fetch(
      `http://localhost:3000/api/houses/${houseSlug}/members/${member.userId}`,
      {
        method: 'DELETE',
        credentials: 'include',
      },
    );

    if (response.ok) {
      await loadMembers();
      if (week) {
        await loadWeek(selectedMachine, week.weekStart);
      }
      setMembersMessage('Removed ' + member.name + '.');
    } else {
      const data = await response.json();
      setMembersMessage(data.error.message);
    }
  }

  return (
    <div className="page">
      {!user && (
        <main className="auth-page">
          <h1 className="auth-title">Waschplan</h1>
          <div className="auth">
            {authMode === 'login' ? (
              <>
                {registerResult && <p>{registerResult}</p>}
                <LoginForm message={loginResult} onSubmit={handleLoginSubmit} />
              </>
            ) : (
              <RegisterForm message={registerResult} onSubmit={handleRegisterSubmit} />
            )}
          </div>
          <button type="button" className="auth-switch" onClick={handleSwitchAuthMode}>
            {authMode === 'login' ? 'Register' : 'Back to login'}
          </button>
        </main>
      )}

      {user && (
        <>
          <header className="topbar">
            <div className="topbar_inner">
              <h1 className="topbar_brand">Waschplan</h1>
              <div className="topbar_meta">
                <UserStatus user={user} />
                <button type="button" className="topbar_logout" onClick={handleLogout}>
                  Log out
                </button>
              </div>
            </div>
          </header>

          <main className="app-main">
            {!houseSlug && (
              <>
                <h2 className="welcome-title">
                  {houseMessage ? houseMessage : 'Welcome, ' + user.name}
                </h2>
                <p className="page-message">
                  Join a building with an invite code, or create a new one.
                </p>
                <div className="no-house">
                  <JoinHouseForm message={joinResult} onSubmit={handleJoinHouse} />
                  <CreateHouseForm message={houseResult} onSubmit={handleCreateHouse} />
                </div>
              </>
            )}

            {houseSlug && (
              <div className="house-layout">
                <section className="card card--wide layout-building">
                  <h2>Building information</h2>
                  {houseMessage && <p className="card-message">{houseMessage}</p>}
                  <div className="house-info">
                    <HouseDetails house={house} role={user.role} />
                    <div className="house-actions">
                      <button type="button" className="btn-light" onClick={handleLeaveHouse}>
                        Leave building
                      </button>
                      {isAdmin && (
                        <button type="button" className="btn-accent" onClick={handleNewInviteCode}>
                          New invite code
                        </button>
                      )}
                    </div>
                  </div>
                </section>
                <section className="card layout-machines">
                  <div className="card-header">
                    <h2>Machines</h2>
                    {isAdmin && (
                      <button type="button" className="btn-light" onClick={toggleManageMachines}>
                        {isManagingMachines ? 'Done' : 'Manage'}
                      </button>
                    )}
                  </div>
                  {machinesMessage && <p className="card-message">{machinesMessage}</p>}
                  <MachineList
                    machines={machines}
                    selectedMachineId={selectedMachine?.id}
                    isAdmin={isAdmin && isManagingMachines}
                    renameMachineId={renameMachineId}
                    onShowWeek={(machine) => handleOpenWeek(machine, nextOpenDay(todayInBerlin()))}
                    onStartRename={(machine) => setRenameMachineId(machine.id)}
                    onCancelRename={() => setRenameMachineId(null)}
                    onRename={handleRenameMachine}
                    onToggleBroken={handleToggleBroken}
                    onDelete={handleDeleteMachine}
                  />
                  {isAdmin && isManagingMachines && (
                    <AddMachineForm message={addMachineMessage} onSubmit={handleAddMachine} />
                  )}
                </section>
                <section className="card layout-week">
                  {weekMessage && <p className="card-message">{weekMessage}</p>}
                  <WeekGrid
                    week={week}
                    machine={selectedMachine}
                    hasMachines={machines.length > 0}
                    isAdmin={isAdmin}
                    bookingMessage={bookingMessage}
                    onPreviousWeek={() =>
                      handleOpenWeek(selectedMachine, addDays(week.weekStart, -7))
                    }
                    onNextWeek={() => handleOpenWeek(selectedMachine, addDays(week.weekStart, 7))}
                    onBook={bookSlot}
                  />
                </section>
                <section className="card layout-bookings">
                  <h2>My bookings</h2>
                  {myBookingsMessage && <p className="card-message">{myBookingsMessage}</p>}
                  {cancelMessage && <p className="card-message">{cancelMessage}</p>}
                  <MyBookings bookings={myBookings} onCancel={cancelBooking} />
                </section>

                {isAdmin && (
                  <section className="card card--wide layout-members">
                    <h2>Members</h2>
                    {membersMessage && <p className="card-message">{membersMessage}</p>}
                    <MemberList
                      members={members}
                      onChangeRole={handleChangeRole}
                      onRemove={handleRemoveMember}
                      currentUserId={user?.id}
                    />
                  </section>
                )}
              </div>
            )}
          </main>
        </>
      )}
    </div>
  );
}
export default App;
