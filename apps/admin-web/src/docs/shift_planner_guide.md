# Shift Planner Feature Guide

This guide explains how to set up and use the Shift Planner feature in the UTrucking Admin App.

## Overview

The Shift Planner allows managers to assign specific movers to shifts on selected dates. The assigned shifts are stored in the Supabase backend and reflected in the mover mobile app.

## Database Setup

Before using the Shift Planner, you need to set up the required database tables in Supabase:

1. Navigate to the Supabase dashboard for your project
2. Go to the SQL Editor
3. Copy and paste the SQL from `src/db/shift_planner_schema.sql`
4. Run the SQL to create the necessary tables and functions

## Features

The Shift Planner includes the following features:

- **Weekly Calendar View**: View shifts for an entire week at a glance
- **Mover Selection**: Filter shifts by specific movers
- **Shift Creation**: Add new shifts with start and end times
- **Shift Editing**: Modify existing shifts
- **Shift Deletion**: Remove shifts that are no longer needed

## Usage

### Viewing Shifts

1. Navigate to the Shift Planner page from the sidebar
2. Use the "Previous Week" and "Next Week" buttons to navigate between weeks
3. Optionally, select a specific mover from the dropdown to filter shifts

### Adding a Shift

1. Click the "Add Shift" button on the day you want to add a shift
2. Select a mover from the dropdown
3. Verify or adjust the date if needed
4. Set the start and end times for the shift
5. Click "Create" to save the shift

### Editing a Shift

1. Click on an existing shift in the calendar
2. Modify the mover, date, start time, or end time as needed
3. Click "Update" to save the changes

### Deleting a Shift

1. Click on an existing shift in the calendar
2. Click the "Delete" button
3. Confirm the deletion when prompted

## Integration with Mover App

The shifts created in the Shift Planner are automatically available to movers in the UTrucking Mover App. Movers can view their assigned shifts in the ShiftClockScreen.

## Troubleshooting

If shifts are not appearing in the calendar:

1. Check that the database tables have been created correctly
2. Verify that the Supabase URL and anon key are set correctly in your environment variables
3. Ensure that the user has the correct permissions (admin role) to view and manage shifts

## Future Enhancements

Future versions of the Shift Planner may include:

- Drag-and-drop interface for easier scheduling
- Warnings for overlapping shifts
- Team-based scheduling
- Export to CSV or generate shift reports
