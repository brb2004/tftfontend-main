import React from 'react';
import { Autocomplete, TextField, Box, Typography, Paper } from '@mui/material';
import { redirect } from "react-router-dom";
import items from './item';
import champions from './unit';
import traits from './trait';
import {Popper}  from '@mui/material';


interface Champion {
  id: number;
  label: string;
  image: string;
}
interface Item {
  id: number;
  label: string;
  image: string;
}
export interface Trait {
  id: number;
  label: string;
  tier: number;
  image: string;
}

export async function clientAction(request: Request) {
  let formData = await request.formData();

  console.log("form submitted", JSON.stringify(formData))
  try {
    const options = {
      method: "GET",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(Object.fromEntries(formData.entries()))
    };
    const url = 'http://127.0.0.1:5000/placement';
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return redirect("/")
  } catch (e: any) {
    console.error("category submission failed", e)
    return { ok: false, error: e }
  } finally {
    //setLoading(false);
  }
}

const ChampionFilters = () => {
  const [selectedFilter1, setSelectedFilter1] = React.useState<Champion | Item | Trait | null>(null);
  const [selectedFilter2, setSelectedFilter2] = React.useState<Champion | Item | Trait | null>(null);
  const [selectedFilter3, setSelectedFilter3] = React.useState<Champion | Item | Trait | null>(null);
  const [placement, setPlacement] = React.useState<number | null>(null);
  const [loadingPlacement, setLoadingPlacement] = React.useState(false);
  const [placementError, setPlacementError] = React.useState<string | null>(null);

// call this whenever selectedFilter1/2/3 changes
const fetchPlacement = async () => {
  setLoadingPlacement(true);
  setPlacementError(null);

  // build payload from your current selections
  const payload = {
    selections: [selectedFilter1, selectedFilter2, selectedFilter3]
      .filter(Boolean)
      .map((x) => (x as Champion | Item | Trait).id), // or use id if your backend expects ids
  };

  try {
    const options = {
      method: 'POST', // <-- use POST since you're sending a body
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    };

    const response = await fetch('http://127.0.0.1:5000/placement?unit', options);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const value = data.placement ?? data.avg_placement;

    setPlacement(typeof value === "number" ? value : Number(value));
  } catch (e: any) {
    setPlacement(null);
    setPlacementError(e.message);
  } finally {
    setLoadingPlacement(false);
  }
};

// trigger it after each selection
React.useEffect(() => {
  // only fetch if at least 1 selection exists
  if (![selectedFilter1, selectedFilter2, selectedFilter3].some(Boolean)) {
    setPlacement(null);
    setPlacementError(null);
    return;
  }
  fetchPlacement();
}, [selectedFilter1, selectedFilter2, selectedFilter3]);

  // Combine champions and items into one list for mixed selection
  const allOptions = [...champions, ...items, ...traits];

  // Filter out already selected items from each filter's options
  const filter1Options = allOptions.filter(
    (option) => option.id !== selectedFilter2?.id && option.id !== selectedFilter3?.id
  );

  const filter2Options = allOptions.filter(
    (option) => option.id !== selectedFilter1?.id && option.id !== selectedFilter3?.id
  );

  const filter3Options = allOptions.filter(
    (option) => option.id !== selectedFilter1?.id && option.id !== selectedFilter2?.id
  );

  return (

    <div>
      <Box sx={{

                  
        padding: 4,
        backgroundColor: '#3b19b8ff',
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        color: 'white'
      }}>
        <Typography variant="h4" gutterBottom align="center">
          TFT Filter Selector
        </Typography>

        <Typography variant="subtitle1" color="text.secondary" align="center" sx={{ mb: 4 }}>
          Select up to 3 champions and/or items to filter your results
        </Typography>

        {/* Three filters in a row using flexbox */}
        <Box sx={{
          display: 'flex',
          flexDirection: 'row',
          gap: 3,
          justifyContent: 'center',
          alignItems: 'flex-start'
        }}>

        <Paper sx={{ p: 3, borderRadius: 2, flex: 1 }}>
          <Typography variant="h6" gutterBottom>
            Filter 1
          </Typography>

          <Autocomplete
            value={selectedFilter1}
            options={filter1Options}
            onChange={(_event, newValue) => setSelectedFilter1(newValue)}
            getOptionLabel={(option) => option.label}
            isOptionEqualToValue={(option, value) => option.id === value.id}

            PopperComponent={(props) => (
              <Popper
                {...props}
                placement="bottom-start"
                sx={{
                  '& .MuiAutocomplete-paper': {
                    width: 800,
                    maxWidth: '90vw',
                  },
                }}
              />
            )}

            renderOption={(props, option) => (
              <Box component="li" {...props} sx={{ display: 'flex', gap: 2, py: 1.5, px: 2 }}>
                <img
                  src={option.image}
                  alt={option.label}
                  style={{
                    width: 100,
                    height: 48,
                    borderRadius: 8,
                    objectFit: 'cover',
                    border: '2px solid #e0e0e0',
                  }}
                />
                <Typography variant="body1" sx={{ fontWeight: 500, fontSize: '1.1rem' }}>
                  {option.label}
                </Typography>
              </Box>
            )}

            renderInput={(params) => (
              <TextField
                {...params}
                label="Select Champion or Item"
                placeholder="Choose a champion or item"
                variant="outlined"
              />
            )}

            sx={{ width: '100%' }}
          />

          {selectedFilter1 && (
            <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
              <img
                src={selectedFilter1.image}
                alt={selectedFilter1.label}
                style={{ width: 100, height: 40, borderRadius: 6, objectFit: 'cover' }}
              />
              <Typography variant="body1" fontWeight="medium">
                {selectedFilter1.label}
              </Typography>
            </Box>
            )}
          </Paper>
                
        <Paper sx={{ p: 3, borderRadius: 2, flex: 1 }}>
          <Typography variant="h6" gutterBottom>
            Filter 2
          </Typography>

          <Autocomplete
            value={selectedFilter2}
            options={filter2Options}
            onChange={(_event, newValue) => setSelectedFilter2(newValue)}
            getOptionLabel={(option) => option.label}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            PopperComponent={(props) => (
              <Popper
                {...props}
                placement="bottom-start"
                sx={{
                  '& .MuiAutocomplete-paper': {
                    width: 800,
                    maxWidth: '90vw',
                  },
                }}
              />
            )}

            renderOption={(props, option) => (
              <Box component="li" {...props} sx={{ display: 'flex', gap: 2, py: 1.5, px: 2 }}>
                <img
                  src={option.image}
                  alt={option.label}
                  style={{
                    width: 100,
                    height: 48,
                    borderRadius: 8,
                    objectFit: 'cover',
                    border: '2px solid #e0e0e0',
                  }}
                />
                <Typography variant="body1" sx={{ fontWeight: 500, fontSize: '1.1rem' }}>
                  {option.label}
                </Typography>
              </Box>
            )}

            renderInput={(params) => (
              <TextField
                {...params}
                label="Select Champion or Item"
                placeholder="Choose a champion or item"
                variant="outlined"
              />
            )}

            sx={{ width: '100%' }}
          />

          {selectedFilter2 && (
            <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
              <img
                src={selectedFilter2.image}
                alt={selectedFilter2.label}
                style={{ width: 100, height: 40, borderRadius: 6, objectFit: 'cover' }}
              />
              <Typography variant="body1" fontWeight="medium">
                {selectedFilter2.label}
              </Typography>
            </Box>
          )}
          </Paper>

          <Paper sx={{ p: 3, borderRadius: 2, flex: 1 }}>
              <Typography variant="h6" gutterBottom>
                Filter 3
              </Typography>

              <Autocomplete
                value={selectedFilter3}
                options={filter3Options}
                onChange={(_event, newValue) => setSelectedFilter3(newValue)}
                getOptionLabel={(option) => option.label}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                PopperComponent={(props) => (
                  <Popper
                    {...props}
                    placement="bottom-start"
                    sx={{
                      '& .MuiAutocomplete-paper': {
                        width: 800,
                        maxWidth: '90vw',
                      },
                    }}
                  />
                )}

                renderOption={(props, option) => (
                  <Box component="li" {...props} sx={{ display: 'flex', gap: 2, py: 1.5, px: 2 }}>
                    <img
                      src={option.image}
                      alt={option.label}
                      style={{
                        width: 100,
                        height: 48,
                        borderRadius: 8,
                        objectFit: 'cover',
                        border: '2px solid #e0e0e0',
                      }}
                    />
                    <Typography variant="body1" sx={{ fontWeight: 500, fontSize: '1.1rem' }}>
                      {option.label}
                    </Typography>
                  </Box>
                )}

                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Select Champion or Item"
                    placeholder="Choose a champion or item"
                    variant="outlined"
                  />
                )}

                sx={{ width: '100%' }}
              />

              {selectedFilter3 && (
                <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
                  <img
                    src={selectedFilter3.image}
                    alt={selectedFilter3.label}
                    style={{ width: 100, height: 40, borderRadius: 6, objectFit: 'cover' }}
                  />
                  <Typography variant="body1" fontWeight="medium">
                    {selectedFilter3.label}
                  </Typography>
                </Box>
              )}
            </Paper>
        </Box>
        {/* Summary section */}
        <Paper sx={{ p: 3, mt: 4, borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom>
            Active Filters
          </Typography>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 3 }}>
            {/* Selected filters */}
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              {[selectedFilter1, selectedFilter2, selectedFilter3].map((item, index) =>
                item ? (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      gap: 1,
                      p: 1.5,
                      backgroundColor: '#e3f2fd',
                      borderRadius: 1,
                      alignItems: 'center',
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.label}
                      style={{ width: 32, height: 32, borderRadius: '4px' }}
                    />
                    <Typography variant="body2" fontWeight="medium">
                      {item.label}
                    </Typography>
                  </Box>
                ) : null
              )}

              {![selectedFilter1, selectedFilter2, selectedFilter3].some(Boolean) && (
                <Typography variant="body2" color="text.secondary">
                  No filters selected
                </Typography>
              )}
            </Box>

            {/* Avg placement */}
            <Box sx={{ minWidth: 180, textAlign: 'right' }}>
              <Typography variant="subtitle2">Avg Placement</Typography>

              {loadingPlacement && <Typography>Calculating…</Typography>}

              {!loadingPlacement && placementError && (
                <Typography color="error">{placementError}</Typography>
              )}

              {!loadingPlacement && !placementError && placement == null && (
                <Typography color="text.secondary">—</Typography>
              )}

              {!loadingPlacement && !placementError && placement != null && (
                <Typography variant="h5" fontWeight={700}>
                  {Number.isFinite(placement) ? placement.toFixed(2) : String(placement)}
                </Typography>
              )}
              </Box>
          </Box>
        </Paper>
      </Box>
    </div>
  );
};

export default ChampionFilters;
