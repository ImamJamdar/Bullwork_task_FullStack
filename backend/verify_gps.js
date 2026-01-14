
async function testTelemetry() {
    try {
        // 1. Login
        const loginRes = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'admin@test.com',
                password: 'admin123'
            })
        });
        const loginData = await loginRes.json();
        const token = loginData.token;
        console.log('Logged in, token obtained.');

        // 2. Get Vehicles
        const vehiclesRes = await fetch('http://localhost:5000/api/vehicles', {
            headers: { Authorization: `Bearer ${token}` }
        });
        const vehiclesData = await vehiclesRes.json();
        const vehicles = vehiclesData.data;

        // 3. Find BMW (DL) and Chevrolet (KA)
        const bmw = vehicles.find(v => v.vehicleNumber.startsWith('DL'));
        const chevy = vehicles.find(v => v.vehicleNumber.startsWith('KA'));

        if (bmw) {
            console.log(`Checking BMW i3 (${bmw.vehicleNumber})...`);
            const telRes = await fetch(`http://localhost:5000/api/telemetry/${bmw._id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const telData = await telRes.json();
            console.log('BMW GPS:', telData.data.gps);
        } else {
            console.log('BMW i3 not found');
        }

        if (chevy) {
            console.log(`Checking Chevrolet Bolt (${chevy.vehicleNumber})...`);
            const telRes = await fetch(`http://localhost:5000/api/telemetry/${chevy._id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const telData = await telRes.json();
            console.log('Chevrolet GPS:', telData.data.gps);
        } else {
            console.log('Chevrolet Bolt not found');
        }

    } catch (error) {
        console.error('Error:', error.message);
    }
}

testTelemetry();
